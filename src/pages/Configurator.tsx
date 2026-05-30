import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import BMW3DCar from "../components/BMW3DCar";
import { colors } from "../components/ColorSelector";
import Footer from "../components/Footer";

const modelOptions = [
  { name: "M2", price: 63200 },
  { name: "M3", price: 73400 },
  { name: "M4", price: 74900 },
  { name: "M5", price: 103500 },
  { name: "X5 M", price: 108900 },
];
const interiors = [
  { name: "Black Merino", price: 0 },
  { name: "Cognac", price: 1950 },
  { name: "Silverstone", price: 1950 },
];
const wheelStyles = [
  { name: "19\" M Sport", price: 0 },
  { name: "20\" M Performance", price: 2100 },
  { name: "20\" Forged", price: 3500 },
];
const packages = [
  { name: "M Sport Package", price: 4500 },
  { name: "Carbon Package", price: 6200 },
  { name: "Comfort Plus", price: 3800 },
];

const Configurator = () => {
  const [model, setModel] = useState(0);
  const [color, setColor] = useState("#1C3F6E");
  const [interior, setInterior] = useState(0);
  const [wheel, setWheel] = useState(0);
  const [selectedPkgs, setSelectedPkgs] = useState<number[]>([]);
  const [showTestDrive, setShowTestDrive] = useState(false);
  const [modelUrl, setModelUrl] = useState<string | undefined>();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (modelUrl) URL.revokeObjectURL(modelUrl);
      const url = URL.createObjectURL(file);
      setModelUrl(url);
    }
  };

  const totalPrice =
    modelOptions[model].price +
    interiors[interior].price +
    wheelStyles[wheel].price +
    selectedPkgs.reduce((s, i) => s + packages[i].price, 0);

  const togglePkg = (i: number) =>
    setSelectedPkgs((prev) => (prev.includes(i) ? prev.filter((p) => p !== i) : [...prev, i]));

  return (
    <div className="min-h-screen pt-20">
      <div className="flex flex-col lg:flex-row h-[calc(100vh-5rem)]">
        {/* 3D Viewer */}
        <div className="flex-1 relative">
          <Canvas camera={{ position: [4.5, 2.2, 4.5], fov: 38 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.25} />
              <directionalLight position={[5, 8, 5]} intensity={1.6} castShadow />
              <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#4488ff" />
              <pointLight position={[0, 4, -5]} intensity={0.9} color="#1C6BFF" />
              <spotLight position={[0, 10, 0]} angle={0.5} penumbra={0.8} intensity={1.2} />
              <BMW3DCar
                color={color}
                modelName={modelOptions[model].name}
                wheelStyle={wheel}
                autoRotate={false}
                modelUrl={modelUrl}
              />
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
                <planeGeometry args={[40, 40]} />
                <meshStandardMaterial color="#040406" metalness={0.8} roughness={0.2} transparent opacity={0.1} />
              </mesh>
              <Environment preset="city" />
              <OrbitControls
                enablePan={false}
                enableZoom={true}
                minDistance={3}
                maxDistance={9}
                minPolarAngle={Math.PI / 8}
                maxPolarAngle={Math.PI / 2.05}
                autoRotate
                autoRotateSpeed={0.6}
              />
            </Suspense>
          </Canvas>
          {/* Price overlay and Custom Model Uploader */}
          <div className="absolute top-6 left-6 flex flex-col gap-4">
            <div className="glass rounded-xl px-5 py-3">
              <span className="text-xs text-muted-foreground font-display tracking-wider">TOTAL</span>
              <div className="font-display text-2xl text-primary">${totalPrice.toLocaleString()}</div>
            </div>

            <label className="cursor-pointer glass rounded-xl px-5 py-3 flex items-center justify-center border border-primary/30 hover:border-primary transition-colors group">
              <input type="file" accept=".glb,.gltf" className="hidden" onChange={handleFileUpload} />
              <div className="text-center">
                <span className="text-xs text-primary font-display tracking-wider group-hover:text-white transition-colors">
                  UPLOAD YOUR BMW (.GLB)
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Config panel */}
        <div className="w-full lg:w-[420px] overflow-y-auto p-6 space-y-8 glass">
          <h2 className="font-display text-xl tracking-wider">CONFIGURE</h2>

          {/* Model */}
          <div>
            <label className="text-xs font-display tracking-widest text-muted-foreground">MODEL</label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {modelOptions.map((m, i) => (
                <button key={m.name} onClick={() => setModel(i)}
                  className={`py-2 text-xs font-display rounded-lg border cursor-pointer transition-all ${model === i ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-muted"
                    }`}
                >{m.name}</button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="text-xs font-display tracking-widest text-muted-foreground">EXTERIOR COLOR</label>
            <p className="text-xs text-foreground mt-1">{colors.find((c) => c.hex === color)?.name}</p>
            <div className="flex flex-wrap gap-3 mt-3">
              {colors.map((c) => (
                <button key={c.hex} onClick={() => setColor(c.hex)}
                  className={`w-8 h-8 rounded-full cursor-pointer transition-all ${color === c.hex ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : "ring-1 ring-border"
                    }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Interior */}
          <div>
            <label className="text-xs font-display tracking-widest text-muted-foreground">INTERIOR</label>
            <div className="mt-2 space-y-2">
              {interiors.map((t, i) => (
                <button key={t.name} onClick={() => setInterior(i)}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border cursor-pointer transition-all flex justify-between ${interior === i ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-muted"
                    }`}
                >
                  <span>{t.name}</span>
                  {t.price > 0 && <span className="text-xs text-secondary">+${t.price.toLocaleString()}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Wheels */}
          <div>
            <label className="text-xs font-display tracking-widest text-muted-foreground">WHEELS</label>
            <div className="mt-2 space-y-2">
              {wheelStyles.map((w, i) => (
                <button key={w.name} onClick={() => setWheel(i)}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border cursor-pointer transition-all flex justify-between ${wheel === i ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-muted"
                    }`}
                >
                  <span>{w.name}</span>
                  {w.price > 0 && <span className="text-xs text-secondary">+${w.price.toLocaleString()}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Packages */}
          <div>
            <label className="text-xs font-display tracking-widest text-muted-foreground">PACKAGES</label>
            <div className="mt-2 space-y-2">
              {packages.map((p, i) => (
                <button key={p.name} onClick={() => togglePkg(i)}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border cursor-pointer transition-all flex justify-between ${selectedPkgs.includes(i) ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-muted"
                    }`}
                >
                  <span>{p.name}</span>
                  <span className="text-xs text-secondary">+${p.price.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-4">
            <button className="w-full py-3 font-display text-sm tracking-wider bg-primary/20 text-primary rounded-lg glow-blue-border hover:bg-primary/30 transition-all cursor-pointer">
              SAVE CONFIGURATION
            </button>
            <button onClick={() => setShowTestDrive(true)}
              className="w-full py-3 font-display text-sm tracking-wider bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all cursor-pointer animate-pulse-glow">
              REQUEST TEST DRIVE
            </button>
          </div>
        </div>
      </div>

      {/* Test drive modal */}
      <AnimatePresence>
        {showTestDrive && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setShowTestDrive(false)}>
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
              className="bg-card border border-border rounded-2xl p-8 w-full max-w-md mx-4"
              onClick={(e) => e.stopPropagation()}>
              <h3 className="font-display text-xl tracking-wider mb-6">REQUEST TEST DRIVE</h3>
              <div className="space-y-4">
                <input placeholder="Full Name" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none" />
                <input placeholder="Email" type="email" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none" />
                <input placeholder="Phone" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none" />
                <input placeholder="Preferred Dealer Location" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none" />
              </div>
              <button className="w-full mt-6 py-3 font-display text-sm tracking-wider bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all cursor-pointer">
                SUBMIT REQUEST
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Configurator;
