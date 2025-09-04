import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "accent" | "outline";
  children: React.ReactNode;
}

export default function AnimatedButton({ 
  variant = "default", 
  className, 
  children, 
  ...props 
}: AnimatedButtonProps) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 relative overflow-hidden";
  
  const variantClasses = {
    default: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    accent: "bg-accent text-accent-foreground hover:scale-105",
    outline: "border border-border text-foreground hover:bg-secondary"
  };

  return (
    <motion.button
      whileHover={{ scale: variant === "accent" ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      <motion.span
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1 }}
        className="relative z-10"
      >
        {children}
      </motion.span>
      {variant === "accent" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-accent via-neon-orange to-accent opacity-0"
          whileHover={{ opacity: 0.2 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
}
