import { motion } from "framer-motion";

interface TeamMemberProps {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  delay?: number;
}

export default function TeamMember({ 
  name, 
  role, 
  description, 
  imageUrl, 
  delay = 0 
}: TeamMemberProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="text-center"
      data-testid={`team-member-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <motion.div 
        className="relative mb-6"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={imageUrl}
          alt={`${name}, ${role}`}
          className="w-32 h-32 rounded-full mx-auto object-cover"
        />
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/20 to-primary/20" />
      </motion.div>
      
      <h4 className="font-manrope font-semibold text-xl mb-2">{name}</h4>
      <p className="text-accent mb-3">{role}</p>
      <p className="text-sm text-muted-foreground">{description}</p>
    </motion.div>
  );
}
