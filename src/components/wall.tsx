"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  BoxGeometry, InstancedBufferAttribute, InstancedBufferGeometry, LinearMipmapLinearFilter, NoColorSpace, PerspectiveCamera,
  TextureLoader, Vector2, type Group, type Mesh, type ShaderMaterial, type Texture,
} from "three";
import { roles, type LensId } from "@/content/profile";
import { createCan, createDrops, loadCanFonts } from "@/lib/can";
import { getRole, subscribe, takeWaveOrigin } from "@/lib/view-store";
import { StudioLight } from "./studio-light";
import { createWallMaterial, lensRgb } from "./wall-material";

const DISTANCE = 1500;
const MURAL = { width: 1920, height: 1080 };
const COLUMNS = 90;
const ROWS = 69;
const PIECES = COLUMNS * ROWS;
const LIFT = 230;

// Seeded, so every visitor sees the same assembly.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function createGeometry() {
  const geometry = new InstancedBufferGeometry();
  const box = new BoxGeometry(1, 1, 1);
  geometry.index = box.index;
  geometry.setAttribute("position", box.getAttribute("position"));
  geometry.setAttribute("normal", box.getAttribute("normal"));
  geometry.instanceCount = PIECES;
  const random = seeded(6210);
  geometry.setAttribute("aSeed", new InstancedBufferAttribute(Float32Array.from({ length: PIECES * 4 }, random), 4));
  geometry.setAttribute("aTile", new InstancedBufferAttribute(new Float32Array(PIECES * 2), 2));
  return geometry;
}

function layTiles(geometry: InstancedBufferGeometry, columns: number) {
  const tiles = geometry.getAttribute("aTile") as InstancedBufferAttribute;
  for (let i = 0; i < PIECES; i++) tiles.setXY(i, i % columns, Math.floor(i / columns));
  tiles.needsUpdate = true;
}

interface Shelf { id: LensId; can: Group; x: number; y: number; height: number; spin: number; speed: number; lift: number }

interface WallProps {
  hero: RefObject<HTMLElement | null>;
  still: boolean;
  onReady: () => void;
}

function Scene({ hero, still, onReady }: WallProps) {
  const invalidate = useThree((state) => state.invalidate);
  const size = useThree((state) => state.size);
  const [geometry] = useState(createGeometry);
  const [material] = useState(createWallMaterial);
  const mesh = useRef<Mesh<InstancedBufferGeometry, ShaderMaterial>>(null);
  const shelf = useRef<Group>(null);
  const motion = useRef({
    role: null as LensId | null,
    tint: roles[0].id as LensId,
    wave: 1,
    pointer: new Vector2(9999, 9999),
    aim: new Vector2(9999, 9999),
    hover: 0,
    hoverGoal: 0,
    intro: 0,
    clock: 0,
    mural: null as Texture | null,
    ready: false,
    /** All three cans are on the shelf. */
    stocked: false,
    cans: [] as Shelf[],
    // Measured on resize so scrolling never forces layout.
    heroEnd: Infinity,
  });

  useEffect(() => {
    const wide = size.width >= size.height;
    layTiles(geometry, wide ? COLUMNS : ROWS);
    material.uniforms.uGrid.value.set(wide ? COLUMNS : ROWS, wide ? ROWS : COLUMNS);
    invalidate();
  }, [geometry, material, size.width, size.height, invalidate]);

  useEffect(() => {
    const state = motion.current;
    const texture = new TextureLoader().load("/photo/mural.webp", () => {
      state.mural = texture;
      invalidate();
    });
    texture.colorSpace = NoColorSpace;
    texture.minFilter = LinearMipmapLinearFilter;
    return () => {
      state.mural = null;
      texture.dispose();
    };
  }, [invalidate]);

  useEffect(() => {
    const state = motion.current;
    const section = hero.current;
    const group = shelf.current;
    if (!section || !group) return;
    let gone = false;
    const made: ReturnType<typeof createCan>[] = [];
    const wake = () => invalidate();

    const measure = () => {
      state.heroEnd = section.getBoundingClientRect().bottom + window.scrollY;
      state.cans.forEach((item) => {
        const box = section.querySelector(`[data-can="${item.id}"]`)?.getBoundingClientRect();
        if (!box) return;
        item.x = box.left + box.width / 2;
        item.y = box.top + window.scrollY + box.height / 2;
        item.height = box.height;
      });
      wake();
    };
    const wet = createDrops();
    void loadCanFonts().then(async () => {
      for (const [i, role] of roles.entries()) {
        // One can at a time, with a breath between, so a slow phone can still scroll and take taps.
        await new Promise((next) => setTimeout(next, 60));
        if (gone) return;
        const item = createCan(role, wet, window.innerWidth < 900 ? 0.5 : 1);
        made.push(item);
        group.add(item.can);
        state.cans.push({ id: role.id, can: item.can, x: 0, y: 0, height: 0, spin: still ? 0 : -5 - i, speed: 0, lift: 0 });
        measure();
      }
      state.stocked = true;
      wake();
    });
    const observer = new ResizeObserver(measure);
    observer.observe(section);

    const move = (event: PointerEvent) => {
      const at = [event.clientX - window.innerWidth / 2, window.innerHeight / 2 - event.clientY] as const;
      if (state.hoverGoal === 0) state.pointer.set(...at);
      state.aim.set(...at);
      state.hoverGoal = 1;
      wake();
    };
    const leave = () => {
      state.hoverGoal = 0;
      wake();
    };
    const lift = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") leave();
    };
    window.addEventListener("resize", measure);
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", lift);
    window.addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", wake, { passive: true });
    const unsubscribe = subscribe(wake);
    return () => {
      gone = true;
      observer.disconnect();
      made.forEach((item) => {
        group.remove(item.can);
        item.dispose();
      });
      state.cans = [];
      state.stocked = false;
      wet.dispose();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", wake);
      unsubscribe();
    };
  }, [hero, still, invalidate]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ size: { width, height }, camera }, rawDelta) => {
    const state = motion.current;
    if (!mesh.current || !state.mural) return;
    const { uniforms } = mesh.current.material;
    uniforms.uMural.value = state.mural;
    const delta = Math.min(rawDelta, 0.05);
    const follow = (rate: number) => (still ? 1 : 1 - Math.exp(-rate * delta));
    state.clock += delta;

    // One world unit is one CSS pixel on the wall.
    if (camera instanceof PerspectiveCamera) {
      const fov = (2 * Math.atan(height / 2 / DISTANCE) * 180) / Math.PI;
      if (Math.abs(camera.fov - fov) > 0.001) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }

    // Tied to the scroll position with no easing, so the tiles stay on the edge of the page.
    const scroll = Math.max(window.scrollY, 0);
    const edge = Math.min(Math.max(scroll + height - state.heroEnd, 0), height + 120);
    const covered = edge >= height + 120;
    const hoverGoal = still || covered ? 0 : state.hoverGoal;
    const hover = state.hover + (hoverGoal - state.hover) * follow(6);
    state.hover = Math.abs(hoverGoal - hover) < 0.0005 ? hoverGoal : hover;
    state.pointer.lerp(state.aim, follow(10));
    state.intro = still ? 1 : Math.min(state.intro + delta / 1.7, 1);

    const role = getRole();
    if (role !== state.role) {
      state.role = role;
      if (role && role !== state.tint) {
        uniforms.uFrom.value.copy(lensRgb[state.tint]);
        state.tint = role;
        state.wave = still ? 1 : 0;
        const from = takeWaveOrigin();
        uniforms.uWaveFrom.value.set(from.x - width / 2, height / 2 - from.y);
      }
      const item = state.cans.find(({ id }) => id === role);
      if (item && !still) item.speed += 9;
    }
    uniforms.uTo.value.copy(lensRgb[state.tint]);
    state.wave = Math.min(state.wave + delta / 1.15, 1);

    // Cover the screen, with the spot Lalith stood on directly behind his portrait.
    const cover = Math.max((width / MURAL.width) * 1.13, (height / MURAL.height) * 1.02);
    uniforms.uFit.value.set(MURAL.width * cover, MURAL.height * cover);
    uniforms.uFocal.value.set(0.449, 0.5);
    uniforms.uView.value.set(width, height);
    uniforms.uPointer.value.copy(state.pointer);
    uniforms.uHover.value = state.hover;
    uniforms.uWave.value = state.wave;
    uniforms.uEdge.value = edge;
    uniforms.uSoft.value = still ? 0 : 1;
    uniforms.uIntro.value = state.intro;
    uniforms.uTime.value = still ? 0 : state.clock;

    // Cans stand in front of the wall, sized and placed by their links in the page.
    const near = (DISTANCE - LIFT) / DISTANCE;
    state.cans.forEach((item, i) => {
      const active = item.id === role;
      const x = (item.x - width / 2) * near;
      const y = (height / 2 - (item.y - scroll)) * near;
      item.lift += ((active ? 1 : 0) - item.lift) * follow(8);
      // A damped spin that always comes to rest with the label facing out.
      const rest = Math.round(item.spin / (Math.PI * 2)) * Math.PI * 2;
      if (!still) {
        item.speed += ((rest - item.spin) * 14 - item.speed * 3.4) * delta;
        item.spin += item.speed * delta;
      }
      const bob = still ? 0 : Math.sin(state.clock * 1.1 + i * 1.9);
      item.can.visible = y > -height && y < height;
      item.can.scale.setScalar(item.height * near * (1 + item.lift * 0.05));
      item.can.position.set(x, y + bob * 4 + item.lift * 14, LIFT);
      item.can.rotation.set(
        0.1 - (state.pointer.y / height) * 0.1 * state.hover,
        item.spin - Math.atan(x / DISTANCE) + bob * 0.09,
        (i - 1) * -0.045 + item.lift * 0.05,
      );
    });

    // The flat cans underneath stay until every 3D one is there to replace them.
    if (!state.ready && state.stocked) {
      state.ready = true;
      onReady();
    }
    if (state.intro < 1 || state.wave < 1 || (!still && !covered)) invalidate();
  });

  return (
    <>
      <StudioLight />
      <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} />
      <group ref={shelf} />
    </>
  );
}

export default function Wall(props: WallProps) {
  return (
    <Canvas flat frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 0, DISTANCE], near: 10, far: 6000, fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} style={{ pointerEvents: "none" }} aria-hidden>
      <Scene {...props} />
    </Canvas>
  );
}
