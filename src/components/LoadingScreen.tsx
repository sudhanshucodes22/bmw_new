import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [isVideoFinished, setIsVideoFinished] = useState(false);

  const handleFinish = () => {
    setIsVideoFinished(true);
    setTimeout(onComplete, 1200); // allow exit animation to finish
  };

  return (
    <AnimatePresence>
      {!isVideoFinished && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-black overflow-hidden"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Cinematic Intro Video */}
          <video
            autoPlay
            muted
            playsInline
            onEnded={handleFinish}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          >
            <source src="/bmw-hero.mp4" type="video/mp4" />
          </video>

          {/* Optional Skip Button after 3 seconds */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="absolute bottom-10 right-10 z-10"
          >
            <button
              onClick={handleFinish}
              className="px-6 py-2 border border-white/20 text-white/50 hover:text-white hover:border-white/50 hover:bg-white/10 rounded-full font-display tracking-[0.2em] text-[10px] transition-all backdrop-blur-md cursor-pointer"
            >
              SKIP INTRO
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
