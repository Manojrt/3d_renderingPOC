import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Html } from "@react-three/drei";

function Model({ src }) {
  const { scene } = useGLTF(src);
  const ref = useRef();
  useFrame(() => {
    // subtle auto-rotate
    if (ref.current) ref.current.rotation.y += 0.001;
  });
  return <primitive ref={ref} object={scene} />;
}

export default function ModelViewer({ src }) {
  return (
    <Canvas camera={{ position: [0, 1, 3] }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Suspense fallback={<Html center>Loading 3D model…</Html>}>
        <Model src={src} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls enablePan={true} enableZoom={true} />
    </Canvas>
  );
}

// Note: put models in public/models/*.glb or replace src with CDN URL
