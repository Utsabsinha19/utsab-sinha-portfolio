"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { LATENT_GRAPH } from "@/lib/projectGraph";
import { useDeckStore } from "@/store/useDeckStore";

export default function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { size } = useThree();
  const focusedNodeId = useDeckStore((s) => s.focusedNodeId);
  const sceneMode = useDeckStore((s) => s.sceneMode);
  const terminalLayout = useDeckStore((s) => s.terminalLayout);

  const desiredPos = useRef(new THREE.Vector3(-2.9, 3.3, 12.6));
  const desiredTarget = useRef(new THREE.Vector3(-2.9, 0, 0));
  const transitioning = useRef(false);
  const userInteracted = useRef(false);

  useEffect(() => {
    const isWideSplit = terminalLayout === "split" && size.width >= 1024;
    const xOffset = isWideSplit ? -2.9 : 0;
    userInteracted.current = false;

    if (sceneMode === "ascii") {
      desiredTarget.current.set(isWideSplit ? -2.0 : 0, 0, 0);
      desiredPos.current.set(isWideSplit ? -2.0 : 0, 0.25, 8.2);
      transitioning.current = true;
      return;
    }

    if (sceneMode === "neural") {
      desiredTarget.current.set(isWideSplit ? -1.4 : 0, 0, 0);
      desiredPos.current.set(isWideSplit ? -1.4 : 0, 0.9, 5.8);
      transitioning.current = true;
      return;
    }

    const node = focusedNodeId ? LATENT_GRAPH.nodeMap[focusedNodeId] : null;
    if (node) {
      const [nx, ny, nz] = node.position;
      const dist = node.category === "core" ? 8.4 : 5.1;
      const dir = new THREE.Vector3(nx, ny * 0.4 + 0.85, nz).normalize();
      if (dir.lengthSq() < 0.01) dir.set(0.2, 0.3, 1).normalize();
      desiredTarget.current.set(nx + (isWideSplit ? -1.25 : 0), ny, nz);
      desiredPos.current.set(
        nx + dir.x * dist + (isWideSplit ? -1.05 : 0),
        ny + dir.y * dist * 0.5 + 0.9,
        nz + dir.z * dist
      );
      transitioning.current = true;
    } else {
      desiredTarget.current.set(xOffset, 0, 0);
      desiredPos.current.set(xOffset, 3.2, 12.6);
      transitioning.current = true;
    }
  }, [focusedNodeId, sceneMode, terminalLayout, size.width]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = state.camera;

    if (transitioning.current) {
      // Frame-rate-independent cinema-rig exponential damping.
      const lambda = reducedMotion ? 100 : 3.2;
      cam.position.x = THREE.MathUtils.damp(cam.position.x, desiredPos.current.x, lambda, dt);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, desiredPos.current.y, lambda, dt);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, desiredPos.current.z, lambda, dt);

      controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.current.x, lambda, dt);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.current.y, lambda, dt);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.current.z, lambda, dt);
      controls.update();

      if (
        cam.position.distanceTo(desiredPos.current) < 0.035 &&
        controls.target.distanceTo(desiredTarget.current) < 0.035
      ) {
        transitioning.current = false;
      }
    } else if (!reducedMotion && !userInteracted.current && !focusedNodeId) {
      // Ultra-subtle handheld dolly breathing sway when idle.
      const t = state.clock.elapsedTime;
      cam.position.y = THREE.MathUtils.damp(
        cam.position.y,
        desiredPos.current.y + Math.sin(t * 0.28) * 0.22,
        1.5,
        dt
      );
      controls.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.055}
      rotateSpeed={0.62}
      zoomSpeed={0.78}
      enablePan={false}
      minDistance={3.0}
      maxDistance={22}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI - 0.3}
      onStart={() => {
        transitioning.current = false;
        userInteracted.current = true;
      }}
    />
  );
}
