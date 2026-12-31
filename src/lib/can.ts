import {
  BoxGeometry, CanvasTexture, CylinderGeometry, Group, LatheGeometry, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace, TorusGeometry, Vector2, type BufferGeometry, type Material, type Texture,
} from "three";
import type { Role } from "@/content/profile";

// A slim can, one unit tall and 0.4 wide. The label wraps a cylinder; everything else is bare metal.
const RADIUS = 0.2;
const W = 2048;
const H = 1352;
const FRONT = 0.3;
const BACK = 0.8;

const family = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "sans-serif";

function paintLabel(role: Role, detail: number) {
  const canvas = document.createElement("canvas");
  canvas.width = W * detail;
  canvas.height = H * detail;
  const c = canvas.getContext("2d")!;
  c.scale(detail, detail);
  const sans = family("--font-sans-face");
  const serif = family("--font-serif-face");

  const base = c.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, role.color);
  base.addColorStop(1, role.deep);
  c.fillStyle = base;
  c.fillRect(0, 0, W, H);

  // Each flavour has its own print.
  c.save();
  c.globalAlpha = 0.16;
  c.fillStyle = c.strokeStyle = "#fff";
  if (role.id === "founder") {
    c.lineWidth = 34;
    for (let i = -8; i < 26; i++) {
      c.beginPath();
      c.moveTo(i * 128, H);
      c.lineTo(i * 128 + 520, 0);
      c.stroke();
    }
  } else if (role.id === "gm") {
    for (let y = 0; y < 14; y++) for (let x = 0; x < 16; x++) if ((x + y) % 2) c.fillRect(x * 128, y * 100, 128, 100);
  } else {
    for (let y = 0; y < 12; y++)
      for (let x = 0; x < 17; x++) {
        c.beginPath();
        c.arc(x * 128 + (y % 2) * 64, y * 122 + 40, 12 + y * 3.4, 0, Math.PI * 2);
        c.fill();
      }
  }
  c.restore();

  // Front: a white band with a hairline either side to hold the name, then the role running up the can.
  const front = FRONT * W;
  c.fillStyle = "#fff";
  c.fillRect(0, 88, W, 172);
  c.fillRect(0, 66, W, 6);
  c.fillRect(0, 276, W, 6);
  c.fillStyle = role.color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = `italic 600 118px ${serif}`;
  c.fillText("Lalith Thota", front, 176);
  c.fillText("Lalith Thota", BACK * W, 176);

  c.save();
  c.translate(front, 830);
  c.rotate(-Math.PI / 2);
  c.fillStyle = "#fff";
  const size = 206;
  c.font = `600 ${size}px ${serif}`;
  const widest = Math.max(...role.lines.map((line) => c.measureText(line).width));
  const fit = Math.min(900 / widest, 1);
  c.scale(fit, fit);
  c.fillText(role.lines[0], 0, -size * 0.56);
  c.fillText(role.lines[1], 0, size * 0.56);
  c.restore();

  // Back: what's inside.
  const back = BACK * W;
  c.fillStyle = "#fff";
  c.fillRect(back - 300, 330, 600, 960);
  c.fillStyle = "#0b0e1a";
  c.textAlign = "left";
  c.font = `600 80px ${serif}`;
  c.fillText("What I bring", back - 264, 400, 528);
  c.fillRect(back - 264, 456, 528, 16);
  role.skills.forEach((skill, i) => {
    const y = 526 + i * 96;
    c.font = `600 34px ${sans}`;
    c.textAlign = "left";
    c.fillText(skill.name, back - 264, y - 8, 384);
    c.textAlign = "right";
    c.fillText(skill.value, back + 264, y - 8, 132);
    c.fillRect(back - 264, y + 32, 528, 4);
  });
  return canvas;
}

// Condensation, as height: droplets that catch the light because the can is cold. Painted once, for every can.
let drops: HTMLCanvasElement | null = null;
function paintDrops() {
  if (drops) return drops;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#000";
  c.fillRect(0, 0, 1024, 1024);
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 520; i++) {
    const r = 1.5 + random() ** 4 * 13;
    const x = random() * 1024;
    const y = random() * 1024;
    const drop = c.createRadialGradient(x, y, 0, x, y, r);
    drop.addColorStop(0, "#fff");
    drop.addColorStop(0.6, "#aaa");
    drop.addColorStop(1, "#0000");
    c.fillStyle = drop;
    c.beginPath();
    c.ellipse(x, y, r, r * 1.15, 0, 0, Math.PI * 2);
    c.fill();
  }
  return (drops = canvas);
}

export async function loadCanFonts() {
  await Promise.all([
    document.fonts.load(`600 206px ${family("--font-serif-face")}`),
    document.fonts.load(`600 34px ${family("--font-sans-face")}`),
    // The rupee sign lives in a separate file, which nothing else has asked for yet.
    document.fonts.load(`600 34px ${family("--font-sans-face")}`, "₹"),
    document.fonts.load(`italic 600 118px ${family("--font-serif-face")}`),
  ]);
}

/** The droplets as a texture. Cans in the same scene should share one. */
export function createDrops() {
  const wet = new CanvasTexture(paintDrops());
  wet.wrapS = wet.wrapT = RepeatWrapping;
  wet.repeat.set(2, 1.3);
  return wet;
}

/** `detail` scales the label: 1 for a can that fills the screen, less for a small one. */
export function createCan(role: Role, wet: Texture, detail = 1) {
  const trash: (BufferGeometry | Material | Texture)[] = [];
  const keep = <T extends BufferGeometry | Material | Texture>(item: T) => (trash.push(item), item);
  const can = new Group();

  const map = keep(new CanvasTexture(paintLabel(role, detail)));
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;

  const paint = keep(new MeshPhysicalMaterial({
    map, metalness: 0.35, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, bumpMap: wet, bumpScale: 1.4, envMapIntensity: 1.1,
  }));
  const metal = keep(new MeshStandardMaterial({ color: "#e3e8ee", metalness: 1, roughness: 0.24, envMapIntensity: 1.35 }));

  const label = new Mesh(keep(new CylinderGeometry(RADIUS, RADIUS, 0.83, 96, 1, true)), paint);
  label.position.y = -0.02;
  label.rotation.y = -FRONT * Math.PI * 2;
  can.add(label);

  const points = (list: [number, number][]) => list.map(([x, y]) => new Vector2(x, y - 0.5));
  const lower = keep(new LatheGeometry(points([[0, 0.035], [0.12, 0.03], [0.14, 0], [0.155, 0.004], [0.185, 0.035], [0.198, 0.055], [RADIUS, 0.066]]), 72));
  const upper = keep(new LatheGeometry(points([[RADIUS, 0.894], [0.197, 0.91], [0.183, 0.935], [0.168, 0.958], [0.166, 0.968], [0.174, 0.974], [0.174, 0.986], [0.166, 0.99], [0.158, 0.984], [0.153, 0.966], [0, 0.966]]), 72));
  can.add(new Mesh(lower, metal), new Mesh(upper, metal));

  const ring = new Mesh(keep(new TorusGeometry(0.03, 0.008, 10, 28)), metal);
  ring.rotation.x = Math.PI / 2;
  ring.scale.set(1, 1.35, 1);
  ring.position.set(0, 0.476, 0.05);
  const tab = new Mesh(keep(new BoxGeometry(0.044, 0.01, 0.06)), metal);
  tab.position.set(0, 0.476, 0);
  can.add(ring, tab);

  return { can, dispose: () => trash.forEach((item) => item.dispose()) };
}
