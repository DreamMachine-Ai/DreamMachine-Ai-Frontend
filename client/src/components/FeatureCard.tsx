import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  delay?: number;
  className?: string;
}

export default function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  features, 
  delay = 0,
  className 
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={cn("glass-card rounded-xl p-8 hover:neon-glow transition-all duration-300", className)}
      data-testid={`feature-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-6">
        <Icon className="text-accent-foreground text-2xl" size={32} />
      </div>
      
      <h3 className="font-manrope font-semibold text-xl mb-4">{title}</h3>
      
      <p className="text-muted-foreground mb-6">{description}</p>
      
      <ul className="text-sm space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
