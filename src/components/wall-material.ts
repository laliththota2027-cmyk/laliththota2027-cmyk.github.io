import { ShaderMaterial, Texture, Vector2, Vector3 } from "three";
import { roles, type LensId } from "@/content/profile";

const rgb = (hex: string) =>
  new Vector3(
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  );

export const lensRgb = Object.fromEntries(roles.map((role) => [role.id, rgb(role.color)])) as Record<LensId, Vector3>;

// On the wall a tile flips when a lens wave passes it, and again as the edge of the second page reaches it.
const vertexShader = /* glsl */ `
  attribute vec2 aTile;
  attribute vec4 aSeed;
  uniform vec2 uView;
  uniform vec2 uGrid;
  uniform vec2 uPointer;
  uniform vec2 uWaveFrom;
  uniform float uHover;
  uniform float uWave;
  uniform float uEdge;
  uniform float uSoft;
  uniform float uIntro;
  uniform float uTime;
  varying vec3 vAxis;
  varying vec3 vNormal2;
  varying vec2 vSpot;
  varying vec2 vCell;
  varying float vFocus;
  varying float vFlip;
  varying float vPlain;

  const float PI = 3.14159265;
  float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }

  void main() {
    vec2 cell = uView / uGrid;
    vec2 spot = (aTile + 0.5) * cell - uView * 0.5;
    float reach = length(uView);

    float intro = 1.0 - pow(1.0 - clamp(uIntro * 1.7 - aSeed.y * 0.7, 0.0, 1.0), 3.0);
    // uEdge is the top of the second page, in pixels up from the bottom of the screen.
    // Tiles turn in a loose band around it, so the page arrives exactly as fast as it is scrolled.
    float below = uEdge - (spot.y + uView.y * 0.5);
    float rise = min(uEdge / 160.0, 1.0) * uSoft;
    float plain = ease((below + (175.0 + (aSeed.z - 0.5) * 70.0) * rise) / mix(1.0, 190.0, uSoft));
    // Anything already on the reading page is in place, even if the wall is still assembling.
    intro = mix(intro, 1.0, plain);

    float front = uWave * (reach + 420.0) - distance(spot, uWaveFrom);
    float flip = ease(front / 420.0);
    float near = distance(spot, uPointer);
    float focus = uHover * exp(-near * near / 26000.0) * (1.0 - plain);

    float angle = PI * (flip + plain);
    float c = cos(angle), s = sin(angle);
    vec3 corner = position;
    corner.xy *= cell * mix(1.01, 0.9, max(focus, sin(flip * PI)));
    corner.z *= min(cell.x, cell.y);
    corner.yz = mat2(c, s, -s, c) * corner.yz;
    vec3 n = normal;
    n.yz = mat2(c, s, -s, c) * n.yz;

    // Lifted tiles tip towards the pointer.
    vec2 away = (spot - uPointer) / 170.0;
    corner.z -= dot(corner.xy, away) * focus * 0.7;

    float swell = sin(spot.x * 0.006 + uTime * 0.7) * sin(spot.y * 0.008 - uTime * 0.5);
    vec3 wall = vec3(spot, swell * 10.0 * (1.0 - plain));
    wall.z += focus * 95.0 + sin(flip * PI) * 90.0 + sin(plain * PI) * 46.0;
    wall.xy += spot * (1.0 - intro) * (0.5 + aSeed.x);
    wall.z += (1.0 - intro) * (380.0 * aSeed.w - 900.0 * aSeed.x);

    vAxis = abs(normal);
    vNormal2 = n;
    vSpot = spot;
    vCell = vec2(position.x, position.y * sign(c + 0.0001)) * cell;
    vFocus = focus;
    vFlip = flip;
    vPlain = plain;
    gl_Position = projectionMatrix * viewMatrix * vec4(wall + corner, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMural;
  uniform vec2 uView;
  uniform vec2 uFit;
  uniform vec2 uFocal;
  uniform vec2 uSubject;
  uniform vec3 uFrom;
  uniform vec3 uTo;
  varying vec3 vAxis;
  varying vec3 vNormal2;
  varying vec2 vSpot;
  varying vec2 vCell;
  varying float vFocus;
  varying float vFlip;
  varying float vPlain;

  vec3 mural(vec2 at) {
    return texture2D(uMural, uFocal + (at - uSubject) / uFit).rgb;
  }

  void main() {
    vec3 lens = mix(uFrom, uTo, step(0.5, vFlip));
    vec3 sharp = mural(vSpot + vCell);
    float tone = dot(sharp, vec3(0.299, 0.587, 0.114));
    // At rest the mural keeps its own colours, held back enough for white type, with a wash of the lens.
    vec3 wall = mix(sharp * 0.62, lens * mix(0.12, 0.85, tone), 0.3);
    // A passing wave shows as solid lens colour, and the pointer brings a tile up to full brightness.
    wall = mix(wall, lens, sin(vFlip * 3.14159) * 0.85);
    wall = mix(wall, sharp, smoothstep(0.1, 0.6, vFocus));
    // The floor of the wall falls into shade, so the cans and the portrait stand out from it.
    float low = smoothstep(0.12, -0.5, vSpot.y / uView.y);
    wall = mix(wall, lens * 0.26 + vec3(0.004, 0.006, 0.02), low * 0.95);
    // On the next page the same mural continues, bleached to a pale print you can read over.
    float page = step(0.5, vPlain);
    wall = mix(wall, mix(vec3(0.80, 0.865, 0.925), vec3(0.925, 0.95, 0.972), smoothstep(0.1, 0.8, tone)), page);

    float front = step(0.5, vAxis.z);
    wall = mix(mix(lens * 0.55, vec3(0.62, 0.7, 0.8), page), wall, front);
    wall *= 0.86 + 0.14 * abs(vNormal2.z) + 0.12 * vNormal2.y * (1.0 - front);

    gl_FragColor = vec4(wall, 1.0);
  }
`;

export function createWallMaterial() {
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uView: { value: new Vector2(1, 1) },
      uGrid: { value: new Vector2(90, 69) },
      uPointer: { value: new Vector2(9999, 9999) },
      uWaveFrom: { value: new Vector2() },
      uFit: { value: new Vector2(1, 1) },
      uFocal: { value: new Vector2(0.449, 0.5) },
      uSubject: { value: new Vector2() },
      uFrom: { value: new Vector3() },
      uTo: { value: new Vector3() },
      uMural: { value: null as Texture | null },
      uHover: { value: 0 },
      uWave: { value: 0 },
      uEdge: { value: 0 },
      uSoft: { value: 1 },
      uIntro: { value: 0 },
      uTime: { value: 0 },
    },
  });
}

