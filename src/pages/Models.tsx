import { useState } from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

const models = [
  { name: "BMW M4 Competition", type: "Sports Coupe", price: "$74,900", hp: "503", zero60: "3.5s", topSpeed: "180 mph", img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/2021_BMW_M4_Competition_Automatic_3.0_Front.jpg" },
  { name: "BMW M3", type: "Sports Sedan", price: "$73,400", hp: "473", zero60: "3.8s", topSpeed: "174 mph", img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/BMW_M3_Competition_%28G80%29_IMG_4041.jpg" },
  { name: "BMW X5 M", type: "Performance SUV", price: "$108,900", hp: "617", zero60: "3.7s", topSpeed: "177 mph", img: "https://upload.wikimedia.org/wikipedia/commons/f/f1/2019_BMW_X5_M50d_Automatic_3.0.jpg" },
  { name: "BMW 7 Series", type: "Luxury Sedan", price: "$93,300", hp: "375", zero60: "4.8s", topSpeed: "155 mph", img: "https://upload.wikimedia.org/wikipedia/commons/9/97/BMW_730d_%28G11%2C_Facelift%29_%E2%80%93_f_16012021.jpg" },
  { name: "BMW M5 Competition", type: "Super Sedan", price: "$130,000", hp: "617", zero60: "3.0s", topSpeed: "190 mph", img: "https://upload.wikimedia.org/wikipedia/commons/3/31/2018_BMW_M5_Automatic_4.4.jpg" },
  { name: "BMW iX", type: "Electric SUV", price: "$87,100", hp: "516", zero60: "4.4s", topSpeed: "124 mph", img: "https://upload.wikimedia.org/wikipedia/commons/b/b2/BMW_iX_IAA_2021_1X7A0204.jpg" },
  { name: "BMW i8", type: "Hybrid Roadster", price: "$147,500", hp: "369", zero60: "4.2s", topSpeed: "155 mph", img: "https://upload.wikimedia.org/wikipedia/commons/e/e9/2016_BMW_i8.jpg" },
  { name: "BMW M2", type: "Compact Sports Car", price: "$63,200", hp: "453", zero60: "3.9s", topSpeed: "177 mph", img: "https://upload.wikimedia.org/wikipedia/commons/b/b8/BMW_G87_M2_1X7A1838.jpg" },
];

const ModelCard = ({ model, index }: { model: typeof models[0]; index: number }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    setTilt({ x: y, y: x });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="group cursor-pointer"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
      }}
    >
      <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsla(220,100%,55%,0.15)]">
        <div className="relative h-48 overflow-hidden">
          <img src={model.img} alt={model.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>
        <div className="p-5">
          <span className="text-[10px] font-display tracking-widest text-primary uppercase">{model.type}</span>
          <h3 className="font-display text-lg mt-1 tracking-wide">{model.name}</h3>
          <p className="text-secondary text-sm font-display mt-1">{model.price}</p>
          <div className="flex gap-4 mt-3 text-[11px] text-muted-foreground">
            <span>{model.hp} HP</span>
            <span>{model.zero60}</span>
            <span>{model.topSpeed}</span>
          </div>
          <button className="mt-4 w-full py-2.5 text-xs font-display tracking-wider rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-all cursor-pointer glow-blue-border">
            VIEW MODEL
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Models = () => (
  <div className="min-h-screen bg-background pt-28 pb-12">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-3xl md:text-5xl tracking-wider mb-3">ALL MODELS</h1>
        <p className="text-muted-foreground text-sm md:text-base font-light">Explore the complete BMW lineup</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {models.map((m, i) => (
          <ModelCard key={m.name} model={m} index={i} />
        ))}
      </div>
    </div>
    <div className="mt-20">
      <Footer />
    </div>
  </div>
);

export default Models;
