import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import BMWLogo from "./BMWLogo";

const navLinks = [
  { label: "Models", path: "/models" },
  { label: "Experience", path: "/experience" },
  { label: "Configure", path: "/configurator" },
  { label: "Gallery", path: "/gallery" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border" : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <BMWLogo size={42} animate />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-body font-light tracking-wide transition-colors cursor-pointer ${location.pathname === link.path
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/configurator"
            className="hidden md:inline-flex px-5 py-2.5 text-sm font-display font-medium tracking-wider text-primary-foreground bg-primary/20 glow-blue-border rounded-full hover:bg-primary/30 transition-all cursor-pointer"
          >
            BUILD YOUR BMW
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          >
            <span className={`w-6 h-[1.5px] bg-foreground transition-all ${mobileOpen ? "rotate-45 translate-y-[4.5px]" : ""}`} />
            <span className={`w-6 h-[1.5px] bg-foreground transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-[1.5px] bg-foreground transition-all ${mobileOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-6 pb-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="block py-3 text-sm font-body text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/configurator"
            className="mt-3 block text-center px-5 py-2.5 text-sm font-display tracking-wider text-primary-foreground bg-primary/20 glow-blue-border rounded-full cursor-pointer"
          >
            BUILD YOUR BMW
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
