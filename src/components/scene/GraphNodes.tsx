"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { executeCommand } from "@/lib/commands";
import { LATENT_GRAPH, type GraphNode } from "@/lib/projectGraph";
import type { ThemeConfig } from "@/lib/themes";
import { useDeckStore } from "@/store/useDeckStore";

function colorForNode(node: GraphNode, theme: ThemeConfig): string {
  switch (node.category) {
    case "core":
      return theme.nodeCore;
    case "project":
      return theme.nodeProject;
    case "skill":
      return theme.nodeSkill;
    case "experience":
      return theme.nodeExp;
    case "education":
      return theme.nodeEdu;
    case "lab":
      return theme.secondary;
  }
}

/** Procedural soft circular radial glow sprite for crisp bokeh particles (zero external assets). */
function createSoftDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.28, "rgba(255,255,255,0.72)");
    grad.addColorStop(0.62, "rgba(255,255,255,0.16)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

type SharedAssets = {
  coreNucleus: THREE.SphereGeometry;
  coreShell: THREE.SphereGeometry;
  coreWire: THREE.IcosahedronGeometry;
  coreRingOuter: THREE.TorusGeometry;
  coreRingMid: THREE.TorusGeometry;
  coreRingInner: THREE.TorusGeometry;
  rivet: THREE.SphereGeometry;
  orbGlass: THREE.SphereGeometry;
  orbInner: THREE.OctahedronGeometry;
  orbHalo: THREE.TorusGeometry;
  skillDisc: THREE.SphereGeometry;
  skillCollar: THREE.TorusGeometry;
  expBevelCube: RoundedBoxGeometry;
  eduSphere: THREE.SphereGeometry;
  eduRing: THREE.TorusGeometry;
  labLens: THREE.SphereGeometry;
  labRing: THREE.TorusGeometry;
  pulseBead: THREE.SphereGeometry;
};

type SculptedNodeProps = {
  node: GraphNode;
  index: number;
  theme: ThemeConfig;
  geos: SharedAssets;
  reducedMotion: boolean;
  isFocused: boolean;
  isHovered: boolean;
  isHighlighted: boolean;
  dimmed: boolean;
  showLabel: boolean;
  onHover: (id: string | null) => void;
};

function SculptedNode({
  node,
  index,
  theme,
  geos,
  reducedMotion,
  isFocused,
  isHovered,
  isHighlighted,
  dimmed,
  showLabel,
  onHover,
}: SculptedNodeProps) {
  const outerRef = useRef<THREE.Group>(null);
  const innerSpinRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const currentScale = useRef(1);
  const currentGlow = useRef(0.32);

  const nodeColor = colorForNode(node, theme);
  const targetScale = isHovered ? 1.32 : isFocused ? 1.26 : isHighlighted ? 1.15 : 1;
  const targetGlow = isHovered || isFocused ? 1.05 : isHighlighted ? 0.72 : dimmed ? 0.08 : 0.34;
  const phase = index * 1.13 + 0.4;

  // Ref to core/inner material so emissive damps smoothly without React re-renders.
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (outerRef.current) {
      currentScale.current = THREE.MathUtils.damp(currentScale.current, targetScale, 7.5, dt);
      outerRef.current.scale.setScalar(currentScale.current);

      if (!reducedMotion) {
        // Gentle harmonic Lissajous float (zero robotic linear bobbing).
        outerRef.current.position.y = node.position[1] + Math.sin(t * 0.82 + phase) * 0.085;
        outerRef.current.position.x = node.position[0] + Math.cos(t * 0.54 + phase * 1.3) * 0.035;
      } else {
        outerRef.current.position.set(node.position[0], node.position[1], node.position[2]);
      }
    }

    if (innerSpinRef.current && !reducedMotion) {
      const speedMult = isHovered || isFocused ? 1.6 : 1;
      innerSpinRef.current.rotation.y += dt * 0.42 * speedMult;
      innerSpinRef.current.rotation.x = Math.sin(t * 0.55 + phase) * 0.35;
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z += dt * (isHovered || isFocused ? 0.75 : 0.24) * (index % 2 === 0 ? 1 : -1);
      ringRef.current.rotation.x = Math.PI / 2.8 + Math.sin(t * 0.45 + phase) * 0.22;
    }

    if (coreMatRef.current) {
      currentGlow.current = THREE.MathUtils.damp(currentGlow.current, targetGlow, 6.5, dt);
      coreMatRef.current.emissiveIntensity = currentGlow.current;
    }
  });

  const glassOpacity = dimmed ? 0.14 : theme.isDark ? 0.3 : 0.42;

  return (
    <group
      ref={outerRef}
      position={node.position}
      onClick={(e) => {
        e.stopPropagation();
        executeCommand(node.command);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(node.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "auto";
      }}
    >
      {node.category === "project" && (
        <>
          {/* Sculpted optical glass enclosure catching real studio lightformers */}
          <mesh geometry={geos.orbGlass}>
            <meshPhysicalMaterial
              color={theme.isDark ? "#FFFDF7" : nodeColor}
              metalness={0.08}
              roughness={0.06}
              clearcoat={1}
              clearcoatRoughness={0.04}
              reflectivity={1}
              ior={1.48}
              envMapIntensity={theme.isDark ? 1.9 : 1.4}
              transparent
              opacity={glassOpacity}
              depthWrite={false}
            />
          </mesh>
          {/* Counter-rotating machined glowing inner jewel */}
          <group ref={innerSpinRef}>
            <mesh geometry={geos.orbInner}>
              <meshStandardMaterial
                ref={coreMatRef}
                color={nodeColor}
                emissive={nodeColor}
                emissiveIntensity={0.34}
                metalness={0.78}
                roughness={0.18}
                envMapIntensity={1.6}
                transparent={dimmed}
                opacity={dimmed ? 0.35 : 1}
              />
            </mesh>
          </group>
          {/* Machined brushed equatorial halo ring */}
          <mesh ref={ringRef} geometry={geos.orbHalo}>
            <meshStandardMaterial
              color={theme.secondary}
              metalness={0.92}
              roughness={0.16}
              envMapIntensity={1.8}
              transparent={dimmed}
              opacity={dimmed ? 0.25 : 0.92}
            />
          </mesh>
        </>
      )}

      {node.category === "skill" && (
        <>
          <mesh geometry={geos.skillDisc} scale={[1, 0.72, 1]}>
            <meshPhysicalMaterial
              ref={coreMatRef}
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={0.28}
              metalness={0.62}
              roughness={0.18}
              clearcoat={0.85}
              clearcoatRoughness={0.08}
              envMapIntensity={1.6}
              transparent={dimmed}
              opacity={dimmed ? 0.3 : 1}
            />
          </mesh>
          <mesh ref={ringRef} geometry={geos.skillCollar}>
            <meshStandardMaterial
              color={theme.ink}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={dimmed ? 0.18 : 0.78}
            />
          </mesh>
        </>
      )}

      {node.category === "experience" && (
        <group ref={innerSpinRef}>
          {/* Chamfered Blender-style beveled cube catching crisp edge highlights */}
          <mesh geometry={geos.expBevelCube}>
            <meshPhysicalMaterial
              ref={coreMatRef}
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={0.26}
              metalness={0.72}
              roughness={0.2}
              clearcoat={0.75}
              clearcoatRoughness={0.1}
              envMapIntensity={1.6}
              transparent={dimmed}
              opacity={dimmed ? 0.3 : 1}
            />
          </mesh>
        </group>
      )}

      {node.category === "education" && (
        <>
          <mesh geometry={geos.eduSphere}>
            <meshPhysicalMaterial
              ref={coreMatRef}
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={0.22}
              metalness={0.55}
              roughness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.7}
              transparent={dimmed}
              opacity={dimmed ? 0.32 : 1}
            />
          </mesh>
          <mesh ref={ringRef} geometry={geos.eduRing}>
            <meshStandardMaterial
              color={theme.secondary}
              metalness={0.95}
              roughness={0.14}
              transparent
              opacity={dimmed ? 0.2 : 0.85}
            />
          </mesh>
        </>
      )}

      {node.category === "lab" && (
        <>
          <mesh geometry={geos.labLens}>
            <meshPhysicalMaterial
              ref={coreMatRef}
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={0.5}
              metalness={0.35}
              roughness={0.1}
              clearcoat={1}
              transparent={dimmed}
              opacity={dimmed ? 0.28 : 0.96}
            />
          </mesh>
          <mesh ref={ringRef} geometry={geos.labRing}>
            <meshStandardMaterial
              color={theme.secondary}
              metalness={0.9}
              roughness={0.18}
              transparent
              opacity={dimmed ? 0.15 : 0.72}
            />
          </mesh>
        </>
      )}

      {showLabel && (
        <Html
          position={[0, node.radius + (node.category === "project" ? 0.48 : 0.34), 0]}
          center
          distanceFactor={14}
          style={{ pointerEvents: "none" }}
        >
          <div
            className="font-mono text-[9.5px] px-2 py-0.5 rounded-md border whitespace-nowrap backdrop-blur-md transition-opacity duration-200"
            style={{
              background: theme.isDark ? "rgba(7,8,10,0.78)" : "rgba(255,255,255,0.88)",
              borderColor: isHovered || isFocused ? theme.borderAccent : theme.border,
              color: isHovered || isFocused ? theme.secondary : theme.ink2,
              opacity: dimmed ? 0.35 : 0.96,
            }}
          >
            {node.shortLabel}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function GraphNodes({
  theme,
  reducedMotion,
}: {
  theme: ThemeConfig;
  reducedMotion: boolean;
}) {
  const coreGroup = useRef<THREE.Group>(null);
  const coreRing1 = useRef<THREE.Mesh>(null);
  const coreRing2 = useRef<THREE.Mesh>(null);
  const coreRing3 = useRef<THREE.Mesh>(null);
  const rivetsRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);
  const pulseRef = useRef<THREE.InstancedMesh>(null);
  const coreGlowRef = useRef<THREE.MeshStandardMaterial>(null);

  const focusedNodeId = useDeckStore((s) => s.focusedNodeId);
  const hoveredNodeId = useDeckStore((s) => s.hoveredNodeId);
  const highlightedNodeIds = useDeckStore((s) => s.highlightedNodeIds);
  const setHoveredNodeId = useDeckStore((s) => s.setHoveredNodeId);
  const sceneMode = useDeckStore((s) => s.sceneMode);

  // High-segment sculpted geometries reused across all nodes.
  const geos = useMemo<SharedAssets>(() => ({
    coreNucleus: new THREE.SphereGeometry(0.46, 64, 64),
    coreShell: new THREE.SphereGeometry(0.68, 64, 64),
    coreWire: new THREE.IcosahedronGeometry(0.84, 2),
    coreRingOuter: new THREE.TorusGeometry(1.42, 0.022, 24, 128),
    coreRingMid: new THREE.TorusGeometry(1.78, 0.015, 20, 128),
    coreRingInner: new THREE.TorusGeometry(1.08, 0.012, 18, 96),
    rivet: new THREE.SphereGeometry(0.032, 12, 12),
    orbGlass: new THREE.SphereGeometry(0.42, 48, 48),
    orbInner: new THREE.OctahedronGeometry(0.21, 1),
    orbHalo: new THREE.TorusGeometry(0.51, 0.012, 18, 84),
    skillDisc: new THREE.SphereGeometry(0.25, 36, 36),
    skillCollar: new THREE.TorusGeometry(0.31, 0.012, 16, 72),
    expBevelCube: new RoundedBoxGeometry(0.32, 0.32, 0.32, 4, 0.065),
    eduSphere: new THREE.SphereGeometry(0.24, 40, 40),
    eduRing: new THREE.TorusGeometry(0.34, 0.011, 14, 72),
    labLens: new THREE.SphereGeometry(0.13, 28, 28),
    labRing: new THREE.TorusGeometry(0.19, 0.008, 12, 48),
    pulseBead: new THREE.SphereGeometry(0.042, 14, 14),
  }), []);

  const dotTexture = useMemo(() => createSoftDotTexture(), []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      dotTexture.dispose();
    };
  }, [geos, dotTexture]);

  // Precision machined micro-rivets along the outer gyroscopic ring.
  const rivetCount = 12;
  useEffect(() => {
    if (!rivetsRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < rivetCount; i++) {
      const a = (i / rivetCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0);
      dummy.updateMatrix();
      rivetsRef.current.setMatrixAt(i, dummy.matrix);
    }
    rivetsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  // Ambient soft bokeh dust points (1 draw call).
  const dustCount = reducedMotion ? 70 : 180;
  const dustGeo = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 4.2 + ((i * 73) % 100) * 0.115;
      const theta = i * 2.39996;
      const y = (((i * 29) % 100) / 100 - 0.5) * 9.5;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [dustCount]);

  useEffect(() => () => dustGeo.dispose(), [dustGeo]);

  // Curved QuadraticBezierCurve3 topology for organic optical-fiber connections.
  const curveEntries = useMemo(() => {
    return LATENT_GRAPH.edges
      .map((edge, idx) => {
        const a = LATENT_GRAPH.nodeMap[edge.source];
        const b = LATENT_GRAPH.nodeMap[edge.target];
        if (!a || !b) return null;
        const start = new THREE.Vector3(...a.position);
        const end = new THREE.Vector3(...b.position);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        // Gentle organic arc bowing radially outward and slightly up.
        const archLift = 0.4 + start.distanceTo(end) * 0.08;
        mid.y += (idx % 2 === 0 ? 1 : -0.45) * archLift;
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        return { edge, curve, pts: curve.getPoints(24) };
      })
      .filter((x): x is { edge: (typeof LATENT_GRAPH.edges)[number]; curve: THREE.QuadraticBezierCurve3; pts: THREE.Vector3[] } => x !== null);
  }, []);

  const activeSet = useMemo(() => {
    const s = new Set<string>(highlightedNodeIds);
    const pivot = hoveredNodeId || focusedNodeId;
    if (pivot) {
      s.add(pivot);
      (LATENT_GRAPH.adjacency[pivot] ?? []).forEach((n) => s.add(n));
    }
    return s;
  }, [focusedNodeId, hoveredNodeId, highlightedNodeIds]);

  const { dimCurveGeo, activeCurveGeo, pulseCurves } = useMemo(() => {
    const dimPts: number[] = [];
    const activePts: number[] = [];
    const activeCurveList: THREE.QuadraticBezierCurve3[] = [];
    const hasFilter = activeSet.size > 0;
    const pivot = hoveredNodeId || focusedNodeId;

    for (const item of curveEntries) {
      const { edge, pts, curve } = item;
      const isActive =
        hasFilter &&
        ((pivot && (edge.source === pivot || edge.target === pivot)) ||
          (highlightedNodeIds.includes(edge.source) && highlightedNodeIds.includes(edge.target)) ||
          (highlightedNodeIds.includes(edge.source) && edge.target === "core:utsab") ||
          (highlightedNodeIds.includes(edge.target) && edge.source === "core:utsab"));

      const bucket = isActive ? activePts : dimPts;
      for (let i = 0; i < pts.length - 1; i++) {
        bucket.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
      if (isActive || (!hasFilter && edge.source === "core:utsab")) {
        activeCurveList.push(curve);
      }
    }

    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.Float32BufferAttribute(dimPts, 3));
    const aGeo = new THREE.BufferGeometry();
    aGeo.setAttribute("position", new THREE.Float32BufferAttribute(activePts, 3));
    return { dimCurveGeo: dGeo, activeCurveGeo: aGeo, pulseCurves: activeCurveList };
  }, [activeSet, curveEntries, focusedNodeId, hoveredNodeId, highlightedNodeIds]);

  useEffect(() => {
    return () => {
      dimCurveGeo.dispose();
      activeCurveGeo.dispose();
    };
  }, [dimCurveGeo, activeCurveGeo]);

  // Pre-allocated temp objects for zero-GC useFrame animation loops.
  const tempObj = useMemo(() => new THREE.Object3D(), []);
  const tempPt = useMemo(() => new THREE.Vector3(), []);
  const maxPulses = 28;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      if (coreGroup.current) {
        coreGroup.current.rotation.y += dt * 0.14;
        const breathe = 1 + Math.sin(t * 1.05) * 0.025;
        coreGroup.current.scale.setScalar(breathe);
      }
      if (coreGlowRef.current) {
        const target = hoveredNodeId === "core:utsab" || focusedNodeId === "core:utsab" ? 1.15 : 0.72 + Math.sin(t * 1.4) * 0.12;
        coreGlowRef.current.emissiveIntensity = THREE.MathUtils.damp(
          coreGlowRef.current.emissiveIntensity,
          target,
          6,
          dt
        );
      }
      // Prime-ratio multi-axis gyroscopic precession so motion never looks looped.
      if (coreRing1.current) {
        coreRing1.current.rotation.z += dt * 0.17;
        coreRing1.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.31) * 0.18;
      }
      if (coreRing2.current) {
        coreRing2.current.rotation.z -= dt * 0.11;
        coreRing2.current.rotation.y = -0.35 + Math.cos(t * 0.23) * 0.24;
      }
      if (coreRing3.current) {
        coreRing3.current.rotation.y += dt * 0.29;
        coreRing3.current.rotation.x = Math.PI / 3.2 + Math.sin(t * 0.43) * 0.14;
      }
      if (dustRef.current) {
        dustRef.current.rotation.y += dt * 0.012;
      }
    }

    // Smooth travelling optical signal pulses along active Bezier curves.
    if (pulseRef.current) {
      const count = reducedMotion ? 0 : Math.min(maxPulses, pulseCurves.length);
      for (let i = 0; i < maxPulses; i++) {
        if (i < count) {
          const progress = (t * (0.28 + (i % 5) * 0.04) + i * 0.31) % 1;
          pulseCurves[i].getPointAt(progress, tempPt);
          const fade = Math.sin(progress * Math.PI);
          tempObj.position.copy(tempPt);
          tempObj.scale.setScalar(0.55 + fade * 0.85);
        } else {
          tempObj.scale.setScalar(0);
        }
        tempObj.updateMatrix();
        pulseRef.current.setMatrixAt(i, tempObj.matrix);
      }
      pulseRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const nonCoreVisible = sceneMode === "latent";

  return (
    <group>
      {/* Soft bokeh ambient particle field */}
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          color={theme.particle}
          map={dotTexture}
          size={0.18}
          sizeAttenuation
          transparent
          opacity={theme.isDark ? 0.52 : 0.28}
          depthWrite={false}
          blending={theme.isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>

      {/* Precision-machined Gyroscopic Neural Core */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          executeCommand("whoami");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredNodeId("core:utsab");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredNodeId(null);
          document.body.style.cursor = "auto";
        }}
      >
        <group ref={coreGroup}>
          {/* Inner glowing molten nucleus */}
          <mesh geometry={geos.coreNucleus}>
            <meshStandardMaterial
              ref={coreGlowRef}
              color={theme.nodeCore}
              emissive={theme.primary}
              emissiveIntensity={0.78}
              roughness={0.22}
              metalness={0.62}
            />
          </mesh>
          {/* Optical glass outer shell */}
          <mesh geometry={geos.coreShell}>
            <meshPhysicalMaterial
              color={theme.isDark ? "#FFF8EB" : theme.nodeCore}
              metalness={0.05}
              roughness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.03}
              reflectivity={1}
              ior={1.52}
              envMapIntensity={theme.isDark ? 2.1 : 1.4}
              transparent
              opacity={theme.isDark ? 0.26 : 0.34}
              depthWrite={false}
            />
          </mesh>
          {/* Ultra-fine geodesic filament shell */}
          <mesh geometry={geos.coreWire}>
            <meshBasicMaterial color={theme.secondary} wireframe transparent opacity={0.18} />
          </mesh>
        </group>

        {/* Outer brushed metal gyroscopic ring + 12 instanced precision rivets */}
        <mesh ref={coreRing1} geometry={geos.coreRingOuter} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <meshStandardMaterial color={theme.secondary} metalness={0.94} roughness={0.16} envMapIntensity={1.9} />
          <instancedMesh ref={rivetsRef} args={[geos.rivet, undefined, rivetCount]}>
            <meshStandardMaterial
              color={theme.ink}
              emissive={theme.primary}
              emissiveIntensity={0.45}
              metalness={0.95}
              roughness={0.12}
            />
          </instancedMesh>
        </mesh>

        {/* Mid gimbal ring */}
        <mesh ref={coreRing2} geometry={geos.coreRingMid} rotation={[-Math.PI / 3.1, -0.35, 0]}>
          <meshStandardMaterial color={theme.accent} metalness={0.9} roughness={0.2} envMapIntensity={1.6} />
        </mesh>

        {/* Inner counter-rotating horizon ring */}
        <mesh ref={coreRing3} geometry={geos.coreRingInner} rotation={[Math.PI / 3.2, 0.5, 0]}>
          <meshStandardMaterial color={theme.ink2} metalness={0.95} roughness={0.12} envMapIntensity={1.8} />
        </mesh>

        <Html position={[0, -1.24, 0]} center distanceFactor={13} style={{ pointerEvents: "none" }}>
          <div
            className="font-mono text-[10px] font-semibold tracking-[0.2em] px-2.5 py-0.5 rounded-md border whitespace-nowrap backdrop-blur-md"
            style={{
              background: theme.isDark ? "rgba(7,8,10,0.76)" : "rgba(255,255,255,0.88)",
              borderColor: theme.borderAccent,
              color: theme.secondary,
            }}
          >
            UTSAB.OS
          </div>
        </Html>
      </group>

      {/* Curved Organic Signal Edges, Travelling Pulses & Sculpted Nodes */}
      {nonCoreVisible && (
        <>
          <lineSegments geometry={dimCurveGeo}>
            <lineBasicMaterial
              color={theme.edge}
              transparent
              opacity={activeSet.size > 0 ? 0.2 : 0.44}
            />
          </lineSegments>

          <lineSegments geometry={activeCurveGeo}>
            <lineBasicMaterial color={theme.edgeActive} transparent opacity={0.86} />
          </lineSegments>

          {/* Travelling luminous data beads along active Bezier curves */}
          <instancedMesh ref={pulseRef} args={[geos.pulseBead, undefined, maxPulses]}>
            <meshBasicMaterial
              color={theme.secondary}
              transparent
              opacity={0.92}
              blending={theme.isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
              depthWrite={false}
            />
          </instancedMesh>

          {LATENT_GRAPH.nodes
            .filter((n) => n.category !== "core")
            .map((node, index) => {
              const isFocused = focusedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const isHighlighted = highlightedNodeIds.includes(node.id);
              const isConnected = activeSet.has(node.id);
              const dimmed = activeSet.size > 0 && !isConnected;
              const showLabel = node.category === "project" || isHovered || isFocused || isHighlighted;

              return (
                <SculptedNode
                  key={node.id}
                  node={node}
                  index={index}
                  theme={theme}
                  geos={geos}
                  reducedMotion={reducedMotion}
                  isFocused={isFocused}
                  isHovered={isHovered}
                  isHighlighted={isHighlighted}
                  dimmed={dimmed}
                  showLabel={showLabel}
                  onHover={setHoveredNodeId}
                />
              );
            })}
        </>
      )}
    </group>
  );
}
