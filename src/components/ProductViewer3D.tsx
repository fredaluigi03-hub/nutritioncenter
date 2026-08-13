import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Text, Cylinder, Environment } from "@react-three/drei";
import type { featuredProducts } from "../data/content";

type Shape = (typeof featuredProducts)[number]["shape"];

function ProductMesh({ shape, color }: { shape: Shape; color: string }) {
  if (shape === "tub") {
    return (
      <group>
        <Cylinder args={[1, 1, 1.5, 48]} castShadow>
          <meshStandardMaterial color={color} metalness={0.35} roughness={0.35} />
        </Cylinder>
        <Cylinder args={[1.02, 1.02, 0.12, 48]} position={[0, 0.81, 0]}>
          <meshStandardMaterial color="#eaf6f4" metalness={0.5} roughness={0.2} />
        </Cylinder>
        <Text
          position={[0, 0, 1.011]}
          fontSize={0.24}
          color="#eaf6f4"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.6}
        >
          ELITE
        </Text>
      </group>
    );
  }

  if (shape === "bar") {
    return (
      <group rotation={[0, 0, 0.05]}>
        <RoundedBox args={[2.2, 0.8, 0.35]} radius={0.08} smoothness={4} castShadow>
          <meshStandardMaterial color={color} metalness={0.15} roughness={0.55} />
        </RoundedBox>
        <Text position={[0, 0, 0.19]} fontSize={0.22} color="#0a1f22" anchorX="center" anchorY="middle">
          ELITE
        </Text>
      </group>
    );
  }

  // pouch
  return (
    <group>
      <RoundedBox args={[1.5, 1.9, 0.55]} radius={0.28} smoothness={4} castShadow>
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.5} />
      </RoundedBox>
      <Text position={[0, 0.1, 0.29]} fontSize={0.2} color="#5eebd4" anchorX="center" anchorY="middle" maxWidth={1.2}>
        ELITE
      </Text>
    </group>
  );
}

export function ProductViewer3D({ shape, color }: { shape: Shape; color: string }) {
  return (
    <div className="h-56 w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0.6, 3.4], fov: 40 }} shadows dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 4, 2]} intensity={1.4} castShadow />
          <pointLight position={[-3, -1, -2]} intensity={0.4} color="#5eebd4" />
          <ProductMesh shape={shape} color={color} />
          <Environment preset="city" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={2.2}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.7}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
