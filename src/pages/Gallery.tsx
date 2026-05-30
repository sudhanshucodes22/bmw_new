import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../components/Footer";

const allImages = [
  { src: "https://upload.wikimedia.org/wikipedia/commons/e/e2/2021_BMW_M4_Competition_Automatic_3.0_Front.jpg", title: "BMW M4 Competition", year: "2024", cat: "m" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/BMW_M3_Competition_%28G80%29_IMG_4041.jpg", title: "BMW M3", year: "2024", cat: "m" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/f/f1/2019_BMW_X5_M50d_Automatic_3.0.jpg", title: "BMW X5 M", year: "2024", cat: "suv" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/9/97/BMW_730d_%28G11%2C_Facelift%29_%E2%80%93_f_16012021.jpg", title: "BMW 7 Series", year: "2024", cat: "m" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/3/31/2018_BMW_M5_Automatic_4.4.jpg", title: "BMW M5 Competition", year: "2024", cat: "m" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/b/b2/BMW_iX_IAA_2021_1X7A0204.jpg", title: "BMW iX", year: "2024", cat: "electric" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/e/e9/2016_BMW_i8.jpg", title: "BMW i8", year: "2024", cat: "electric" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/b/b8/BMW_G87_M2_1X7A1838.jpg", title: "BMW M2", year: "2024", cat: "m" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/2/25/BMW_i8_Concept_IAA.jpg", title: "BMW Vision Next", year: "2025", cat: "concept" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/7/72/BMW_G45_20_IMG_3794.jpg", title: "BMW X3", year: "2024", cat: "suv" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/a/ad/BMW_i4_IMG_6695.jpg", title: "BMW i4", year: "2024", cat: "electric" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/b/b9/BMW_G06_IMG_3142.jpg", title: "BMW X6 Concept", year: "2025", cat: "concept" },
];

const filters = [
  { label: "All", value: "all" },
  { label: "M Series", value: "m" },
  { label: "SUV", value: "suv" },
  { label: "Electric", value: "electric" },
  { label: "Concept Cars", value: "concept" },
];

const Gallery = () => {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "all" ? allImages : allImages.filter((img) => img.cat === filter);

  const openLightbox = (i: number) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const navLightbox = (dir: number) => {
    if (lightbox === null) return;
    const next = lightbox + dir;
    if (next >= 0 && next < filtered.length) setLightbox(next);
  };

  return (
    <div className="min-h-screen bg-background pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-5xl tracking-wider mb-3">GALLERY</h1>
          <p className="text-muted-foreground text-sm font-light">A visual celebration of BMW design</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button key={f.value} onClick={() => setFilter(f.value)}
              className={`px-5 py-2 text-xs font-display tracking-wider rounded-full border cursor-pointer transition-all ${filter === f.value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-muted"
                }`}
            >{f.label}</button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer break-inside-avoid"
                onClick={() => openLightbox(i)}
              >
                <img src={img.src} alt={img.title} loading="lazy" className="w-full rounded-lg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <p className="font-display text-sm text-foreground">{img.title}</p>
                    <p className="text-xs text-muted-foreground">{img.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}>
            <button onClick={(e) => { e.stopPropagation(); navLightbox(-1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl text-foreground/60 hover:text-foreground cursor-pointer z-10">‹</button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              src={filtered[lightbox].src} alt={filtered[lightbox].title}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()} />
            <button onClick={(e) => { e.stopPropagation(); navLightbox(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl text-foreground/60 hover:text-foreground cursor-pointer z-10">›</button>
            <button onClick={closeLightbox}
              className="absolute top-6 right-6 text-xl text-foreground/60 hover:text-foreground cursor-pointer">✕</button>
            <div className="absolute bottom-8 text-center">
              <p className="font-display text-lg">{filtered[lightbox].title}</p>
              <p className="text-xs text-muted-foreground">{filtered[lightbox].year}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-20"><Footer /></div>
    </div>
  );
};

export default Gallery;
