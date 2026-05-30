import { motion } from "framer-motion";

interface ColorSelectorProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
}

const colors = [
  { name: "Alpine White", hex: "#F5F5F0" },
  { name: "Sapphire Black", hex: "#0A0A0F" },
  { name: "M Blue Metallic", hex: "#1C3F6E" },
  { name: "Isle of Man Green", hex: "#1E3A2F" },
  { name: "São Paulo Yellow", hex: "#D4A017" },
  { name: "Frozen Dark Grey", hex: "#3A3A3A" },
  { name: "Toronto Red", hex: "#8B1A1A" },
  { name: "Skyscraper Grey", hex: "#6B7280" },
];

const ColorSelector = ({ selectedColor, onColorChange }: ColorSelectorProps) => (
  <section className="py-20 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-2xl md:text-3xl tracking-wider mb-4"
      >
        CHOOSE YOUR COLOR
      </motion.h2>
      <p className="text-muted-foreground mb-10 text-sm">
        {colors.find((c) => c.hex === selectedColor)?.name || "Select a color"}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {colors.map((c) => (
          <motion.button
            key={c.hex}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onColorChange(c.hex)}
            className={`w-12 h-12 rounded-full cursor-pointer transition-all duration-300 ${
              selectedColor === c.hex ? "ring-2 ring-primary ring-offset-4 ring-offset-background glow-blue" : "ring-1 ring-border"
            }`}
            style={{ backgroundColor: c.hex }}
            title={c.name}
          />
        ))}
      </div>
    </div>
  </section>
);

export { colors };
export default ColorSelector;
