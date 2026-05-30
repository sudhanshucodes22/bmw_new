import { useState, Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import BMW3DCar from "../components/BMW3DCar";
import ColorSelector from "../components/ColorSelector";
import StatsStrip from "../components/StatsStrip";
import Footer from "../components/Footer";

const statCards = [
  { label: "503 HP", sub: "Twin-Turbo Power" },
  { label: "0-60 in 3.5s", sub: "Launch Control" },
  { label: "M TwinPower Turbo", sub: "3.0L Inline-6" },
];

const CameraRig = () => {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.object.position.set(6, 3, 6);
      controlsRef.current.target.set(0, 0, 0);
    }
  }, []);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={false}
      minPolarAngle={Math.PI / 4}
      maxPolarAngle={Math.PI / 2.2}
      autoRotate={false}
    />
  );
};

const Index = () => {
  const [carColor, setCarColor] = useState("#1C3F6E");
  const [modelUrl, setModelUrl] = useState<string | undefined>();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (modelUrl) URL.revokeObjectURL(modelUrl);
      const url = URL.createObjectURL(file);
      setModelUrl(url);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-background">

        {/* 3D Canvas */}
        <div className="absolute inset-0 z-10">
          <Canvas
            camera={{ position: [6, 3, 6], fov: 35 }}
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.15} />
              <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
              <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#4488ff" />
              <pointLight position={[0, 4, -5]} intensity={0.9} color="#1C6BFF" />
              <spotLight position={[0, 10, 0]} angle={0.5} penumbra={0.8} intensity={1.2} />

              <BMW3DCar color={carColor} modelUrl={modelUrl} />

              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
                <planeGeometry args={[30, 30]} />
                <meshStandardMaterial color="#050507" metalness={0.85} roughness={0.15} transparent opacity={0.6} />
              </mesh>

              <Environment preset="city" />
              <CameraRig />
            </Suspense>
          </Canvas>
        </div>

        {/* Hero text overlay */}
        <div className="relative z-10 text-center pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-display text-4xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-4"
          >
            DESIGNED TO THRILL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-muted-foreground text-lg md:text-xl font-light tracking-wide"
          >
            The Ultimate Driving Machine
          </motion.p>
        </div>

        {/* Floating stat cards */}
        <div className="absolute bottom-20 left-0 right-0 z-10 flex justify-center gap-4 md:gap-8 px-4">
          {statCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 + i * 0.2 }}
              className="glass rounded-xl px-5 py-3 text-center animate-float"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <div className="font-display text-sm md:text-lg font-bold text-primary">
                {card.label}
              </div>
              <div className="text-[10px] md:text-xs text-muted-foreground mt-1">{card.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Floating Upload Custom Model Button */}
        <div className="absolute top-24 right-8 z-20">
          <label className="cursor-pointer glass rounded-xl px-6 py-4 flex flex-col items-center justify-center border border-primary/30 hover:border-primary transition-all group shadow-xl">
            <input type="file" accept=".glb,.gltf" className="hidden" onChange={handleFileUpload} />
            <span className="text-sm text-primary font-display tracking-widest group-hover:text-white transition-colors mb-1">
              UPLOAD BMW (.GLB)
            </span>
            <span className="text-[10px] text-muted-foreground w-40 text-center uppercase tracking-wide">
              Click to load your custom model directly
            </span>
          </label>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 z-10"
        >
          <div className="w-5 h-8 border border-muted-foreground/30 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* COLOR SELECTOR */}
      <ColorSelector selectedColor={carColor} onColorChange={setCarColor} />

      {/* STATS */}
      <StatsStrip />

      <Footer />
    </div>
  );
};

export default Index;
