import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Brain, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

export default function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "How It Works", path: "/how-it-works" },
    { label: "Pricing", path: "/pricing" },
    { label: "About", path: "/about" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group" data-testid="logo-link">
            {/* <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Brain className="text-accent-foreground text-lg" />
            </div>
            <span className="font-manrope font-bold text-xl gradient-text">
              DreamMachine AI
            </span> */}
            <img src="./images/logo.png" alt="DreamMachine AI Logo" className="h-28 w-40" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex pl-60 space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`nav-item transition-all duration-300 hover:text-accent hover:-translate-y-0.5 ${
                  isActive(item.path) ? "text-accent" : "text-foreground"
                }`}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          {/* <div className="hidden md:flex items-center space-x-4">
            <AnimatedButton
              variant="outline"
              className="px-4 py-2 text-sm font-medium"
              data-testid="button-sign-in"
            >
              Sign In
            </AnimatedButton>
            <AnimatedButton
              variant="accent"
              className="px-4 py-2 text-sm font-medium neon-glow"
              data-testid="button-get-started"
            >
              Get Started
            </AnimatedButton>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground hover:text-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-border"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-2 px-4 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? "text-accent bg-accent/10"
                      : "text-foreground hover:text-accent hover:bg-secondary"
                  }`}
                  data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <AnimatedButton
                  variant="outline"
                  className="w-full"
                  data-testid="mobile-button-sign-in"
                >
                  Sign In
                </AnimatedButton>
                <AnimatedButton
                  variant="accent"
                  className="w-full neon-glow"
                  data-testid="mobile-button-get-started"
                >
                  Get Started
                </AnimatedButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
