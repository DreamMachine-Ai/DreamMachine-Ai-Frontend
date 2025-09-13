import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import AnimatedButton from "./AnimatedButton";
import { cn } from "@/lib/utils";

interface PricingFeature {
  name: string;
  included: boolean;
}

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: PricingFeature[];
  isPopular?: boolean;
  buttonText: string;
  buttonVariant?: "default" | "accent" | "outline";
  delay?: number;
}

export default function PricingCard({
  title,
  price,
  period,
  features,
  isPopular = false,
  buttonText,
  buttonVariant = "outline",
  delay = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={cn(
        "glass-card rounded-xl p-8 relative transition-all duration-300",
        isPopular && "border-accent"
      )}
      data-testid={`pricing-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="font-manrope font-bold text-2xl mb-2">{title}</h3>
        <div className="text-4xl font-bold mb-2">{price}</div>
        <p className="text-muted-foreground">{period}</p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            {feature.included ? (
              <Check className="text-accent mr-3 flex-shrink-0" size={20} />
            ) : (
              <X className="text-muted-foreground mr-3 flex-shrink-0" size={20} />
            )}
            <span className={feature.included ? "" : "text-muted-foreground"}>
              {feature.name}
            </span>
          </li>
        ))}
      </ul>

      <a href="/about"><AnimatedButton
        variant={buttonVariant}
        className={cn(
          "w-full py-3",
          isPopular && buttonVariant === "accent" && "neon-glow"
        )}
        data-testid={`button-${title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {buttonText}
      </AnimatedButton></a>
    </motion.div>
  );
}
