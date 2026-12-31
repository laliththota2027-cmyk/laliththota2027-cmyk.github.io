"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Reflections for the metal, baked once from a small lit room, plus a key and a rim light.
export function StudioLight() {
  const get = useThree((state) => state.get);
  useEffect(() => {
    const { gl, scene, invalidate } = get();
    const generator = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = generator.fromScene(room, 0.03);
    scene.environment = target.texture;
    generator.dispose();
    room.dispose();
    invalidate();
    return () => {
      scene.environment = null;
      target.dispose();
    };
  }, [get]);
  return (
    <>
      <directionalLight position={[-3, 4, 5]} intensity={1.6} />
      <directionalLight position={[5, 1, -2]} intensity={2.2} />
    </>
  );
}
