import { motion } from "framer-motion";

interface BMWLogoProps {
  size?: number;
  animate?: boolean;
  className?: string;
}

const BMWLogo = ({ size = 48, animate = false, className = "" }: BMWLogoProps) => {
  const r = size / 2;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      whileHover={animate ? { rotate: 360 } : undefined}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Outer ring */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="#A0A0A0" strokeWidth="3" />
      <circle cx="50" cy="50" r="45" fill="#1a1a1a" />
      {/* Inner circle with quadrants */}
      <circle cx="50" cy="50" r="38" fill="none" stroke="#A0A0A0" strokeWidth="1.5" />
      {/* Blue quadrants */}
      <path d="M50 12 A38 38 0 0 1 88 50 L50 50 Z" fill="#0066B1" />
      <path d="M50 88 A38 38 0 0 1 12 50 L50 50 Z" fill="#0066B1" />
      {/* White quadrants */}
      <path d="M88 50 A38 38 0 0 1 50 88 L50 50 Z" fill="#FFFFFF" />
      <path d="M12 50 A38 38 0 0 1 50 12 L50 50 Z" fill="#FFFFFF" />
      {/* BMW text */}
      <defs>
        <path id="textArc" d="M50 50 m-34,0 a34,34 0 1,1 68,0" fill="none" />
      </defs>
      <text fill="#A0A0A0" fontSize="11" fontWeight="bold" fontFamily="Arial, sans-serif" letterSpacing="4">
        <textPath href="#textArc" startOffset="26%">BMW</textPath>
      </text>
    </motion.svg>
  );
};

export default BMWLogo;
