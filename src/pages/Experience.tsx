import { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import Footer from "../components/Footer";

// Highly Detailed Procedural S58 Engine Block
const EngineBlock = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.2; });

  const aluminum = new THREE.MeshPhysicalMaterial({ color: "#aaaaaa", metalness: 0.9, roughness: 0.3, clearcoat: 0.2 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#222222", metalness: 0.8, roughness: 0.6 });
  const carbon = new THREE.MeshStandardMaterial({ color: "#111", metalness: 0.9, roughness: 0.8, wireframe: true });
  const gold = new THREE.MeshPhysicalMaterial({ color: "#FFD700", metalness: 1, roughness: 0.2 });

  return (
    <group ref={ref} scale={0.65} position={[0, -0.5, 0]}>
      {/* Main Block (Inline 6) */}
      <mesh material={aluminum} position={[0, 0, 0]}>
        <boxGeometry args={[1.4, 1.8, 3.2]} />
      </mesh>

      {/* Oil Pan */}
      <mesh material={darkMetal} position={[0, -1.05, 0]}>
        <boxGeometry args={[1.6, 0.3, 3.4]} />
      </mesh>

      {/* Valve Cover with Carbon Texture mapping abstractly */}
      <mesh material={carbon} position={[0, 1.05, 0]}>
        <boxGeometry args={[1.2, 0.3, 3.0]} />
      </mesh>

      {/* 6 Cylinders / Ignition Coils */}
      {[-1.2, -0.7, -0.2, 0.3, 0.8, 1.3].map((z, i) => (
        <group key={`cyl-${i}`} position={[0, 1.3, z]}>
          <mesh material={darkMetal}><cylinderGeometry args={[0.15, 0.15, 0.4, 16]} /></mesh>
          <mesh material={gold} position={[0, 0.25, 0]}><cylinderGeometry args={[0.08, 0.08, 0.2, 16]} /></mesh>
        </group>
      ))}

      {/* Twin Turbochargers (Side mounted) */}
      {[-0.8, 0.8].map((z, i) => (
        <group key={`turbo-${i}`} position={[1.1, 0, z]}>
          <mesh material={aluminum} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.15, 16, 32]} />
          </mesh>
          <mesh material={darkMetal} rotation={[Math.PI / 2, 0, 0]} position={[0.2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.1, 0.4, 16]} />
          </mesh>
        </group>
      ))}

      {/* Intake Manifold Tubes */}
      {[-1.2, -0.7, -0.2, 0.3, 0.8, 1.3].map((z, i) => (
        <mesh key={`intake-${i}`} material={aluminum} position={[-0.8, 0.5, z]} rotation={[0, 0, -Math.PI / 4]}>
          <cylinderGeometry args={[0.12, 0.12, 1.2, 16]} />
        </mesh>
      ))}

      {/* Exhaust Manifold leading to Turbos */}
      <mesh material={darkMetal} position={[0.8, 0.3, 0]}>
        <boxGeometry args={[0.6, 0.4, 2.8]} />
      </mesh>
    </group>
  );
};


const m4Specs = [
  {
    group: "Powertrain", items: [
      { label: "Engine", value: "3.0L M TwinPower Turbo I6" },
      { label: "Transmission", value: "8-Speed M Steptronic" },
      { label: "Torque", value: "650 Nm (479 lb-ft)" }
    ]
  },
  {
    group: "Performance", items: [
      { label: "0-100 km/h", value: "3.5 Seconds" },
      { label: "Top Speed", value: "290 km/h (M Driver)" },
      { label: "Efficiency", value: "Integrated Brake System" }
    ]
  },
  {
    group: "Dynamics", items: [
      { label: "Drivetrain", value: "M xDrive with 2WD Mode" },
      { label: "Chassis", value: "Adaptive M Suspension" },
      { label: "Differential", value: "Active M Differential" }
    ]
  },
  {
    group: "Exterior", items: [
      { label: "Wheels", value: "19\"/20\" M Forged Double-spoke" },
      { label: "Exhaust", value: "Quad Tailpipes with Flaps" },
      { label: "Roof", value: "Carbon Fiber Reinforced Plastic" }
    ]
  }
];

const techFeatures = [
  { title: "M Drive Professional", desc: "Track-ready driving dynamics with configurable M Mode settings", icon: "🏁" },
  { title: "Active M Differential", desc: "Variable locking differential for maximum traction in corners", icon: "⚙️" },
  { title: "M Carbon Ceramic Brakes", desc: "Fade-resistant stopping power for extreme performance", icon: "🛑" },
  { title: "BMW Head-Up Display", desc: "Critical driving data projected directly in your line of sight", icon: "📊" },
  { title: "Harman Kardon 3D Sound", desc: "Surround sound audio system with 16 speakers", icon: "🔊" },
  { title: "Intelligent Personal Assistant", desc: "Voice-activated AI that learns your driving preferences", icon: "🤖" },
];

const Experience = () => {
  const trackRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      const car = carRef.current;
      if (!track || !car) return;

      const section = track.closest("section");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      const length = track.getTotalLength();
      const point = track.getPointAtLength(progress * length);

      // Calculate tangent for rotation
      const nextProgress = Math.min(progress + 0.001, 1);
      const nextPoint = track.getPointAtLength(nextProgress * length);
      const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);

      // Apply transform directly in SVG coordinate space
      car.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${angle}deg)`;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-28">
      {/* Section 1 - Engine with Peak Detailing */}
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 px-6 max-w-7xl mx-auto overflow-hidden">
        {/* Background Blueprint Grid */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#1C6BFF 0.5px, transparent 0.5px), linear-gradient(90deg, #1C6BFF 0.5px, transparent 0.5px)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="w-full lg:w-1/2 h-[500px] relative z-10 flex items-center justify-center">
          <Canvas camera={{ position: [4, 2, 4], fov: 35 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 5, 5]} intensity={2} />
              <pointLight position={[-3, 2, -2]} intensity={1} color="#1C6BFF" />
              <EngineBlock />
              <Environment preset="studio" />
            </Suspense>
          </Canvas>

          {/* Floating Detail Tags to fill space */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="absolute top-20 left-10 glass border border-primary/20 p-3 rounded-lg text-[10px] tracking-widest text-primary font-display flex flex-col gap-1"
          >
            <span>STRUCTURAL: AL-7071</span>
            <div className="w-full h-[1px] bg-primary/30" />
            <span className="text-foreground">COMPRESSION: 10.2:1</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="absolute bottom-20 right-10 glass border border-gold/20 p-3 rounded-lg text-[10px] tracking-widest text-gold font-display flex flex-col gap-1"
          >
            <span>FUEL: DIRECT-INJECTION</span>
            <div className="w-full h-[1px] bg-gold/30" />
            <span className="text-foreground">PRESSURE: 350 BAR</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="w-full lg:w-1/2 text-center lg:text-left relative z-10">
          <span className="font-display text-xs tracking-[0.4em] text-primary">THE ENGINE</span>
          <h2 className="font-display text-3xl md:text-6xl tracking-wider mt-3 mb-6 leading-tight">
            S58. 510 HP.<br />
            <span className="text-gradient-gold">HIGH PERFORMANCE.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm max-w-md mx-auto lg:mx-0">
            Engineered at BMW M GmbH, the S58 3.0-liter inline-six features M TwinPower Turbo technology,
            delivering lightning-fast response and relentless power through its forged crankshaft
            and 3D-printed cylinder head core.
          </p>
          <div className="flex gap-10 mt-10 justify-center lg:justify-start">
            {[{ v: "510", l: "HORSEPOWER" }, { v: "650", l: "NM TORQUE" }, { v: "7,200", l: "RPM LIMIT" }].map((s) => (
              <div key={s.l} className="text-center group cursor-default">
                <div className="font-display text-3xl text-primary group-hover:text-gold transition-colors">{s.v}</div>
                <div className="text-[10px] text-muted-foreground tracking-widest mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section 1.5 - Full-Screen Chromeless Cinematic Loop */}
      <section className="relative w-full h-[90vh] bg-black overflow-hidden z-20 shadow-2xl border-y border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <iframe
            className="w-full h-[130%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.35]"
            src="https://www.youtube.com/embed/SZgr1hBbFDo?autoplay=1&mute=0&controls=0&rel=0&modestbranding=1&loop=1&playlist=SZgr1hBbFDo&iv_load_policy=3&showinfo=0"
            title="BMW Cinematic Commercial"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          />
        </div>
        {/* Anti-UI Overlay + Tech Scanline */}
        <div className="absolute inset-0 z-30 bg-transparent pointer-events-auto overflow-hidden">
          <div className="absolute inset-0 bg-scanline opacity-[0.03] pointer-events-none" />
        </div>

        {/* Subtle Branding Overlays */}
        <div className="absolute top-10 left-10 z-40">
          <span className="font-display text-[10px] tracking-[0.5em] text-white/40 uppercase">Cinematic Experience</span>
        </div>
        <div className="absolute bottom-10 right-10 z-40">
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Section 2 - Track */}
      <section className="relative min-h-[200vh] px-6">
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <span className="font-display text-xs tracking-[0.4em] text-primary">THE TRACK</span>
            <h2 className="font-display text-3xl md:text-4xl tracking-wider mt-3 mb-8 text-center">
              NÜRBURGRING <span className="text-gradient-gold">7:38</span>
            </h2>
          </motion.div>
          <div className="relative w-full max-w-2xl aspect-[4/3]">
            <svg viewBox="0 0 400 300" className="w-full h-full filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
              <defs>
                <linearGradient id="asphaltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1a1a1a" />
                  <stop offset="100%" stopColor="#2a2a2a" />
                </linearGradient>
              </defs>

              {/* Outer Glow / Boundary */}
              <path
                d="M50,150 C50,60 120,20 200,30 C280,40 330,80 350,140 C370,200 320,270 240,280 C160,290 100,240 70,200 C40,160 50,150 50,150"
                fill="none"
                stroke="#1C6BFF"
                strokeWidth="28"
                opacity="0.1"
                style={{ filter: 'blur(8px)' }}
              />

              {/* Main Asphalt Surface */}
              <path
                d="M50,150 C50,60 120,20 200,30 C280,40 330,80 350,140 C370,200 320,270 240,280 C160,290 100,240 70,200 C40,160 50,150 50,150"
                fill="none"
                stroke="url(#asphaltGrad)"
                strokeWidth="24"
              />

              {/* Inner Track Markings */}
              <path
                d="M50,150 C50,60 120,20 200,30 C280,40 330,80 350,140 C370,200 320,270 240,280 C160,290 100,240 70,200 C40,160 50,150 50,150"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.5"
                strokeDasharray="4,8"
                opacity="0.4"
              />

              {/* Realistic Racing Curbs (Red/White) at Apex points */}
              {[
                { start: "M180,28 C200,28 220,30", color: "#FF3333" },
                { start: "M345,120 C348,135 350,150", color: "#FF3333" },
                { start: "M75,208 C65,195 56,180", color: "#FF3333" }
              ].map((curb, i) => (
                <g key={`curb-${i}`}>
                  <path d={curb.start} fill="none" stroke="#ffffff" strokeWidth="6" />
                  <path d={curb.start} fill="none" stroke={curb.color} strokeWidth="6" strokeDasharray="6,6" />
                </g>
              ))}

              {/* Invisible Track Path for Car Animation Only */}
              <path
                ref={trackRef}
                d="M50,150 C50,60 120,20 200,30 C280,40 330,80 350,140 C370,200 320,270 240,280 C160,290 100,240 70,200 C40,160 50,150 50,150"
                fill="none"
                stroke="transparent"
                strokeWidth="1"
              />

              {/* High-detail Top-down Car Graphic */}
              <g
                ref={carRef}
                style={{ transformOrigin: '0px 0px', transition: 'transform 0.05s linear' }}
              >
                <g transform="translate(-16, -8)">
                  {/* Chassis Shadow */}
                  <rect x="1" y="1" width="30" height="14" rx="5" fill="black" opacity="0.4" />
                  {/* Main Body */}
                  <path
                    d="M2,7 C2,3 6,2 10,2 L22,2 C26,2 30,3 30,7 C30,11 26,12 22,12 L10,12 C6,12 2,11 2,7"
                    fill="#1C6BFF"
                  />
                  {/* Roof & Pillars */}
                  <rect x="10" y="3.5" width="12" height="7" rx="2" fill="#0A192F" />
                  <rect x="12" y="4.5" width="8" height="5" rx="1" fill="#1C6BFF" opacity="0.6" />
                  {/* Headlights */}
                  <rect x="26" y="3" width="3" height="1.5" rx="0.5" fill="#fff" opacity="0.8" />
                  <rect x="26" y="9.5" width="3" height="1.5" rx="0.5" fill="#fff" opacity="0.8" />
                  {/* Aggressive Rear Wing */}
                  <rect x="0" y="2" width="2" height="10" rx="1" fill="#111" />
                  <rect x="1" y="5.5" width="4" height="3" fill="#111" />
                </g>
              </g>
            </svg>
          </div>
          <div className="flex gap-8 mt-8">
            {[{ v: "7:38", l: "LAP TIME" }, { v: "180", l: "TOP SPEED MPH" }, { v: "3.5s", l: "0-60 MPH" }].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-xl text-primary">{s.v}</div>
                <div className="text-[10px] text-muted-foreground tracking-widest mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2.5 - M4 COMPETITION M-HUB DATA CENTER */}
      <section className="py-32 px-6 relative overflow-hidden bg-black/40 border-y border-white/5">
        {/* Decorative Data Stream Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <span className="font-display text-[10px] tracking-[0.5em] text-primary">TECHNICAL DOSSIER</span>
            <h2 className="font-display text-4xl md:text-7xl tracking-wider mt-4">
              M4 COMPETITION <br />
              <span className="text-gradient-gold">DATA HUB.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {m4Specs.map((group, idx) => (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass p-10 border border-white/10 rounded-3xl group hover:border-primary/40 transition-all duration-500 shadow-2xl"
              >
                <div className="text-xs tracking-[0.4em] text-primary mb-8 font-display uppercase border-l-2 border-primary pl-4">{group.group}</div>
                <div className="space-y-8">
                  {group.items.map((item) => (
                    <div key={item.label} className="border-b border-white/5 pb-6 last:border-0 last:pb-0 group/item">
                      <div className="text-[11px] tracking-[0.2em] text-muted-foreground mb-2 uppercase group-hover/item:text-primary transition-colors">{item.label}</div>
                      <div className="font-display text-xl text-foreground group-hover:text-gold transition-colors leading-tight">{item.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 flex flex-col md:flex-row items-center justify-between gap-12 p-10 glass border-primary/20 rounded-3xl"
          >
            <div className="flex-1">
              <h3 className="font-display text-2xl tracking-wider mb-4">ENGINEERING SUPREMACY.</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
                The M4 Competition xDrive uses an intelligent M-specific all-wheel drive system
                that seamlessly distributes power between the front and rear axles. For the purist,
                2WD mode delivers the raw rear-wheel drive experience BMW M is famous for.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="font-display text-4xl text-primary">3.4s</div>
                <div className="text-[10px] text-muted-foreground tracking-widest mt-2">0-100 KM/H</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl text-gold">510</div>
                <div className="text-[10px] text-muted-foreground tracking-widest mt-2">HORSEPOWER</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3 - Technology */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-display text-xs tracking-[0.4em] text-primary">THE TECHNOLOGY</span>
          <h2 className="font-display text-3xl md:text-5xl tracking-wider mt-3">
            INNOVATION <span className="text-gradient-gold">UNLEASHED</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techFeatures.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-3xl mb-4">{feat.icon}</div>
              <h3 className="font-display text-sm tracking-wider text-foreground mb-2">{feat.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Experience;
