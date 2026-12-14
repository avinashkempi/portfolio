"use client";
import * as T from "three";
import { Canvas, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { buildLayer, offsets, release } from "./geometry";
import { phoneModel } from "./phone";
import type { Scene } from "../cases";

type Props = {
  active: number;
  scene?: Scene;
  ready: () => void;
  onLayer?: (index: number) => void;
};
function model(scene: Scene) {
  const group = new T.Group();
  const metal = new T.MeshStandardMaterial({
    color: 0x484861,
    metalness: 0.55,
    roughness: 0.37,
  });
  const light = new T.MeshBasicMaterial({ color: 0xb094ff });
  const silver = new T.MeshStandardMaterial({
    color: 0xbfc3e2,
    metalness: 0.45,
  });
  const box = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    material: T.Material,
  ) => {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    group.add(mesh);
  };
  if (scene === "voice") {
    for (let j = 0; j < 82; j++) {
      const points = [];
      for (let i = 0; i <= 144; i++) {
        const t = i / 144,
          x = t * 6.65 - 3.325;
        const y =
          Math.sin(t * 11 + j / 28) *
            Math.pow(Math.sin(t * Math.PI), 2) *
            1.42 +
          Math.cos(t * 19 - j / 17) * 0.3;
        points.push(
          new T.Vector3(
            x,
            y,
            (j - 41) * 0.032 + Math.sin(t * 9 + j * 0.05) * 0.28,
          ),
        );
      }
      const line = new T.Line(
        new T.BufferGeometry().setFromPoints(points),
        new T.LineBasicMaterial({
          color: new T.Color().setHSL(
            0.6 + j * 0.0017,
            0.97,
            0.65 + 0.23 * Math.sin(j * 0.08) ** 2,
          ),
          transparent: true,
          opacity: 0.77,
        }),
      );
      group.add(line);
    }
    for (let i = 0; i < 3; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(1.8 + 0.07 * i, 0.012, 6, 96),
        i === 0 ? light : metal,
      );
      ring.rotation.y = 1.16;
      ring.position.x = 0.4 * i - 0.4;
      group.add(ring);
    }
    group.rotation.y = -0.22;
  } else if (scene === "school") {
    phoneModel(group);
  } else {
    box(5, 0.28, 5, 0, -0.74, 0, metal);
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        box(2, 0.18, 2, 1.2 * i, -0.49, 1.2 * j, silver);
        box(1.95, 0.07, 1.95, 1.2 * i, -0.38, 1.2 * j, light);
        for (let k = 0; k < 3; k++) {
          const h = 0.7 + 0.3 * j + k * 0.21;
          box(
            0.51,
            h,
            1.64,
            1.2 * i + (k - 1) * 0.61,
            h / 2 - 0.33,
            1.2 * j,
            metal,
          );
          for (let r = 0; r < 7; r++)
            box(
              0.4,
              0.024,
              0.06,
              1.2 * i + (k - 1) * 0.61,
              h - 0.32,
              1.2 * j + (r - 3) * 0.22,
              silver,
            );
        }
        const line = new T.Line(
          new T.BufferGeometry().setFromPoints([
            new T.Vector3(1.2 * i, 0.06, 1.2 * j),
            new T.Vector3(1.2 * i, 1.77, 1.2 * j),
            new T.Vector3(0, 1.77, 0),
          ]),
          new T.LineBasicMaterial({ color: 0xad92ff }),
        );
        group.add(line);
      }
    box(0.7, 0.7, 0.7, 0, 1.77, 0, light);
    group.rotation.set(0.5, -0.71, 0);
  }
  return group;
}
function World({ active, scene: requestedScene, ready, onLayer }: Props) {
  const [scene, display] = useState(requestedScene);
  const group = useRef<T.Group>(null!);
  const { invalidate, gl, camera, size } = useThree();
  // Collapse the previous scene into a thin plane before unfolding the next.
  // Reverse the collapse when the visitor scrolls back before it finishes.
  useEffect(() => {
    if (!requestedScene) return;
    const scale = group.current.scale;
    if (requestedScene === scene) {
      const open = gsap.to(scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.69,
        ease: "power3.out",
        onUpdate: invalidate,
      });
      return () => {
        open.kill();
      };
    }
    const close = gsap.to(scale, {
      x: 0.8,
      y: 0.036,
      z: 0.28,
      duration: 0.31,
      ease: "power2.in",
      onUpdate: invalidate,
      onComplete: () => display(requestedScene),
    });
    return () => {
      close.kill();
    };
  }, [requestedScene, scene, invalidate]);
  const parts = useMemo(
    () => (scene ? [model(scene)] : offsets.map((_, i) => buildLayer(i))),
    [scene],
  );
  useLayoutEffect(() => {
    camera.zoom = Math.min(size.width, size.height) / 7.38;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  useEffect(() => {
    const element = gl.domElement;
    const parent = element.closest(".visual")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rot = group.current.rotation;
    const tilt = (e: Event) => {
      const ev = e as PointerEvent;
      if (reduce || ev.pointerType !== "mouse") return;
      const rect = element.getBoundingClientRect();
      const dx =
        ev.type === "pointerleave"
          ? 0
          : (ev.clientX - rect.left) / rect.width - 0.5;
      const dy =
        ev.type === "pointerleave"
          ? 0
          : (ev.clientY - rect.top) / rect.height - 0.5;
      gsap.to(rot, {
        x: (scene ? 0 : 0.44) + dy * 0.17,
        y: (scene ? 0 : -0.68) + dx * 0.33,
        duration: 0.68,
        overwrite: true,
        onUpdate: invalidate,
      });
    };
    parent.addEventListener("pointermove", tilt);
    parent.addEventListener("pointerleave", tilt);
    const frame = requestAnimationFrame(() => {
      ready();
      invalidate();
    });
    const ctx = gsap.context(() => {
      if (!reduce) {
        if (!scene)
          parts.forEach((part, i) =>
            gsap.from(part.rotation, {
              y: -0.14,
              duration: 1.1,
              delay: i * 0.045,
              ease: "power3.out",
              onUpdate: invalidate,
            }),
          );
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      ctx.revert();
      gsap.killTweensOf(rot);
      parent.removeEventListener("pointermove", tilt);
      parent.removeEventListener("pointerleave", tilt);
      parts.forEach(release);
    };
  }, [parts, gl, scene, ready, invalidate]);
  useEffect(() => {
    if (scene) return;
    const tweens = parts.flatMap((part, i) => {
      const opts = {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 0.64,
        ease: "power3.out",
        onUpdate: invalidate,
      };
      const selected = i === active;
      return [
        gsap.to(part.position, {
          y: offsets[i] + (active < 0 ? 0 : Math.sign(active - i) * 0.39),
          x: selected ? 0.38 : 0,
          ...opts,
        }),
        gsap.to(part.scale, {
          x: selected ? 1.06 : active < 0 ? 1 : 0.88,
          z: selected ? 1.06 : active < 0 ? 1 : 0.88,
          ...opts,
        }),
      ];
    });
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [active, parts, invalidate, scene]);
  function pick(event: ThreeEvent<MouseEvent>) {
    // Additive bloom sprites are not physical surfaces.
    const nearest = event.intersections.find(
      (hit) => hit.object instanceof T.Mesh,
    );
    if (!nearest) return;
    const index = parts.findIndex((part) => nearest.object.parent === part);
    if (index >= 0) {
      event.stopPropagation();
      onLayer?.(index);
    }
  }
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 5, 4]} intensity={3} />
      <directionalLight position={[-5, 4, 0]} color="#a98aff" intensity={4} />
      <group
        ref={group}
        onClick={onLayer ? pick : undefined}
        rotation={scene ? [0, 0, 0] : [0.44, -0.68, 0]}
      >
        {parts.map((p, i) => (
          <primitive key={p.uuid} object={p} dispose={null} />
        ))}
      </group>
    </>
  );
}
export default function Engine(props: Props) {
  const capture = new URLSearchParams(location.search).has("renderPosters");
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 14], near: 0.1, far: 40 }}
      frameloop="demand"
      dpr={[1, 1.8]}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: capture }}
    >
      <World {...props} />
    </Canvas>
  );
}
