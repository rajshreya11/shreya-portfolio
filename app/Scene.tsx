import { Canvas, useFrame } from "@react-three/fiber";
import {
  RoundedBox,
  useTexture,
  Instances,
  Instance,
  Environment,
  Lightformer,
} from "@react-three/drei";
import {
  Group,
  MathUtils,
  Shape,
  Path,
  ExtrudeGeometry,
  SRGBColorSpace,
  DirectionalLight,
} from "three";
import { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "next-themes";
export type Props = {
  selected: number;
  pick: (i: number) => void;
  mode: string;
  fail: () => void;
  ready: () => void;
};
const colors = ["#c6baff", "#6adfff", "#ad7aff", "#859bff"];
const corners = [-1, 1].flatMap((x) =>
  [-1, 1].map((z) => [x * 1.55, z * 1.55]),
);
// A milled chassis with clipped corners and a recessed glass insert.
function contour(path: Path, r: number) {
  const cut = 0.26;
  path.moveTo(-r + cut, -r);
  for (const [x, y] of [
    [r - cut, -r],
    [r, -r + cut],
    [r, r - cut],
    [r - cut, r],
    [-r + cut, r],
    [-r, r - cut],
    [-r, -r + cut],
  ])
    path.lineTo(x, y);
  path.closePath();
}
function makeFrame() {
  const shape = new Shape(),
    hole = new Path();
  contour(shape, 2);
  contour(hole, 1.84);
  shape.holes.push(hole);
  const frame = new ExtrudeGeometry(shape, {
    depth: 0.125,
    bevelSize: 0.025,
    bevelThickness: 0.03,
    bevelSegments: 3,
  });
  frame.center();
  frame.rotateX(-Math.PI / 2);
  return frame;
}
function Engine({ selected, pick, mode, ready }: Props) {
  const root = useRef<Group>(null!),
    key = useRef<DirectionalLight>(null!),
    progress = useRef({ v: 0 }),
    elapsed = useRef(0);
  const { resolvedTheme } = useTheme(),
    light = resolvedTheme === "light";
  const maps = useTexture(colors.map((_, i) => "/face" + i + ".svg"));
  const frame = useMemo(() => makeFrame(), []);
  const chips = useMemo(
    () =>
      maps.map((map) => {
        const chip = map.clone();
        chip.repeat.set(0.28, 0.28);
        chip.offset.set(0.36, 0.36);
        chip.colorSpace = SRGBColorSpace;
        return chip;
      }),
    [maps],
  );
  useEffect(() => () => chips.forEach((c) => c.dispose()), [chips]);
  useEffect(() => () => frame.dispose(), [frame]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(progress.current, {
      v: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.getElementById(mode),
        start: mode === "intro" ? "top top" : "top bottom",
        end: mode === "intro" ? "bottom bottom" : "center center",
        scrub: 0.4,
      },
    });
    ready();
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [mode, ready]);
  useFrame(({ pointer, camera, size }, delta) => {
    const dt = Math.min(delta, 0.06),
      g = root.current,
      t = (elapsed.current += dt),
      p = progress.current.v;
    const focus = mode === "contact",
      angle = focus ? 0.38 + p * 0.5 : 0.46 - 0.13 * p;
    const zoom =
      Math.min(size.width, size.height) /
      (focus ? 7.4 : 7.05 + 0.24 * p + (selected < 0 ? 0 : 0.28));
    if (Math.abs(camera.zoom - zoom) > 0.01) {
      camera.zoom = t < 0.09 ? zoom : MathUtils.damp(camera.zoom, zoom, 10, dt);
      camera.updateProjectionMatrix();
    }
    g.rotation.y = MathUtils.damp(
      g.rotation.y,
      -0.64 + pointer.x * 0.21 + p * (focus ? 0.64 : 0.2),
      4,
      dt,
    );
    g.rotation.x = MathUtils.damp(
      g.rotation.x,
      angle - pointer.y * 0.085,
      4,
      dt,
    );
    key.current.position.x = MathUtils.damp(
      key.current.position.x,
      3 + pointer.x * 4 - 8 * Math.exp(-t * 1.6),
      3,
      dt,
    );
    const gap = focus
      ? 1.08 - 0.74 * p
      : 1.03 + 0.3 * p + 0.12 * Math.exp(-t * 2);
    // Keep the interconnects seated at both ends, even during inspection.
    g.children.forEach((layer, i) => {
      const target =
        (1.5 - i) * gap + (selected < 0 ? 0 : Math.sign(selected - i) * 0.14);
      layer.position.y = MathUtils.damp(layer.position.y, target, 7, dt);
      if (!i) return;
      const span = g.children[i - 1].position.y - layer.position.y;
      const bus = layer.getObjectByName("bus")!;
      bus.scale.y = span;
      // A single packet traverses interface → API → logic → storage.
      const u = ((t * 0.85) % 3) - (i - 1),
        packet = layer.getObjectByName("packet")!;
      packet.visible = u >= 0 && u < 1;
      packet.position.y = (1 - u) * span;
    });
  });
  return (
    <>
      <directionalLight
        ref={key}
        position={[-5, 5, 3]}
        intensity={light ? 1.8 : 2.15}
      />
      <group ref={root} rotation={[0.46, -0.64, 0]}>
        {colors.map((color, i) => {
          const lit = selected === i || (selected < 0 && i === 2);
          return (
            <group
              key={color}
              position-y={(1.5 - i) * 1.05}
              onClick={(e) => {
                e.stopPropagation();
                if (mode !== "contact") pick(i);
              }}
            >
              <mesh geometry={frame}>
                <meshStandardMaterial
                  color={light ? "#62647f" : "#9298b2"}
                  metalness={0.93}
                  roughness={0.19}
                  envMapIntensity={light ? 1.2 : 1.45}
                />
              </mesh>
              <mesh
                geometry={frame}
                scale={[1.004, 0.14, 1.004]}
                position-y={-0.012}
              >
                <meshBasicMaterial color={lit ? "#ffffff" : color} />
              </mesh>
              <RoundedBox
                args={[3.73, 0.16, 3.73]}
                radius={0.076}
                smoothness={2}
              >
                <meshPhysicalMaterial
                  color={light ? "#96a1cd" : "#22213e"}
                  metalness={0.24}
                  clearcoat={1}
                  roughness={0.19}
                  transparent
                  opacity={light ? 0.87 : 0.72}
                  emissive={color}
                  emissiveIntensity={lit ? 0.29 : 0.035}
                />
              </RoundedBox>
              <mesh rotation-x={-Math.PI / 2} position-y={0.098}>
                <planeGeometry args={[3.72, 3.72]} />
                <meshStandardMaterial
                  map={maps[i]}
                  map-colorSpace={SRGBColorSpace}
                  metalness={0.28}
                  roughness={0.37}
                  transparent
                  opacity={lit ? 1 : 0.88}
                  emissiveMap={maps[i]}
                  emissive="white"
                  emissiveIntensity={lit ? 0.55 : light ? 0.08 : 0.19}
                />
              </mesh>
              <RoundedBox
                args={[1.08, 0.095, 1.08]}
                position-y={0.15}
                radius={0.045}
              >
                <meshStandardMaterial
                  color="#19172e"
                  metalness={0.72}
                  roughness={0.28}
                />
              </RoundedBox>
              <mesh position-y={0.165}>
                <boxGeometry args={[1.087, 0.013, 1.087]} />
                <meshBasicMaterial color={lit ? "#ffffff" : color} />
              </mesh>
              <mesh rotation-x={-Math.PI / 2} position-y={0.201}>
                <planeGeometry args={[1.04, 1.04]} />
                <meshBasicMaterial map={chips[i]} />
              </mesh>
              <Instances limit={8} frames={1}>
                <cylinderGeometry args={[0.091, 0.102, 0.065, 12]} />
                <meshStandardMaterial metalness={0.86} roughness={0.22} />
                {corners.flatMap(([x, z]) =>
                  [-1, 1].map((y) => (
                    <Instance
                      key={[x, y, z].join()}
                      position={[x, y * 0.11, z]}
                    />
                  )),
                )}
              </Instances>
              {i > 0 && (
                <>
                  <group name="bus">
                    <Instances limit={4}>
                      <cylinderGeometry args={[0.035, 0.035, 1, 12]} />
                      <meshPhysicalMaterial
                        color={color}
                        metalness={0.55}
                        roughness={0.18}
                        clearcoat={1}
                        emissive={color}
                        emissiveIntensity={0.12}
                      />
                      {corners.map(([x, z]) => (
                        <Instance key={x + ":" + z} position={[x, 0.5, z]} />
                      ))}
                    </Instances>
                    <mesh position-y={0.5}>
                      <cylinderGeometry args={[0.35, 0.35, 1, 8]} />
                      <meshStandardMaterial
                        color="#171730"
                        metalness={0.73}
                        roughness={0.25}
                        emissive={color}
                        emissiveIntensity={lit ? 0.55 : 0.15}
                      />
                    </mesh>
                  </group>
                  <mesh name="packet" position={[-1.55, 0.5, 1.55]}>
                    <cylinderGeometry args={[0.064, 0.064, 0.14, 12]} />
                    <meshBasicMaterial color="white" />
                  </mesh>
                </>
              )}
            </group>
          );
        })}
      </group>
    </>
  );
}
export default function Scene(props: Props) {
  // Fiber intentionally loses the context after unmount. Only listen on the current canvas.
  const { fail } = props;
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const target = canvas.current;
    const lost = () => {
      if (target?.isConnected) fail();
    };
    target?.addEventListener("webglcontextlost", lost, { once: true });
    return () => target?.removeEventListener("webglcontextlost", lost);
  }, [fail]);
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 10], zoom: 70 }}
      ref={canvas}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={4}
          position={[-3, 3, 4]}
          rotation-y={-0.6}
          scale={[2, 7, 1]}
        />
        <Lightformer
          intensity={4.8}
          position={[4, 2, 1]}
          rotation-y={Math.PI / 2}
          scale={[4, 5, 1]}
        />
        <Lightformer
          intensity={1.9}
          color="#9faaff"
          position={[0, -3, 0]}
          rotation-x={Math.PI / 2}
          scale={[9, 3, 1]}
        />
      </Environment>
      <Engine {...props} />
    </Canvas>
  );
}
