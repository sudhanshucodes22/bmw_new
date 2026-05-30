import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export interface StatItem {
  value: number | string;
  suffix?: string;
  label: string;
}

interface StatsStripProps {
  stats?: StatItem[];
}

const defaultStats: StatItem[] = [
  { value: 100, suffix: "+", label: "Years of Innovation" },
  { value: 12, suffix: "M+", label: "Cars Sold" },
  { value: 140, suffix: "+", label: "Countries" },
  { value: 30, suffix: "+", label: "Models" },
];

const AnimatedCounter = ({ target, suffix = "" }: { target: number | string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || typeof target !== "number") return;
    let frame: number;
    const duration = 2000;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  if (typeof target === "string") {
    return (
      <div ref={ref} className="text-center">
        <span className="font-display text-3xl md:text-5xl font-bold text-foreground">
          {target}{suffix}
        </span>
      </div>
    );
  }

  return (
    <div ref={ref} className="text-center">
      <span className="font-display text-3xl md:text-5xl font-bold text-foreground">
        {count}{suffix}
      </span>
    </div>
  );
};

const StatsStrip = ({ stats = defaultStats }: StatsStripProps) => (
  <section className="py-20 border-y border-border bg-card/30">
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-2"
        >
          <AnimatedCounter target={stat.value} suffix={stat.suffix} />
          <span className="text-xs md:text-sm text-muted-foreground tracking-wider uppercase font-display">
            {stat.label}
          </span>
        </motion.div>
      ))}
    </div>
  </section>
);

export default StatsStrip;
