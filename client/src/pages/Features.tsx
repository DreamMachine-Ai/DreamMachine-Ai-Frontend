import { motion } from "framer-motion";
// import { Brain, Play, Palette, Download, Users, History } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import AnimatedButton from "@/components/AnimatedButton";

export default function Features() {
  const features = [
    {
      icon: "/images/features icon.png",
      title: "AI-Powered Script-to-Storyboard Conversion",
      description: "Advanced AI analyzes your script's narrative structure, character actions, and visual elements to generate accurate storyboard representations.",
      features: ["Natural language processing", "Character recognition", "Scene analysis"]
    },
    {
      icon: "/images/features icon (2).png",
      title: "Rough Animation Generation",
      description: "Create basic animated previews to visualize camera movements, character actions, and scene transitions before full production.",
      features: ["Camera movement simulation", "Character animation", "Transition effects"]
    },
    {
      icon: "/images/features icon (3).png",
      title: "Multiple Art Styles & Visual Templates",
      description: "Choose from various artistic styles and templates to match your project's aesthetic and creative vision.",
      features: ["Sketch style", "Comic book style", "Cinematic style"]
    },
    {
      icon: "/images/features icon (4).png",
      title: "Export Options (PDF, GIF, MP4)",
      description: "Export your storyboards in multiple formats for different use cases and sharing preferences.",
      features: ["High-resolution PDF", "Animated GIF", "MP4 video"]
    },
    {
      icon: "/images/features icon (5).png",
      title: "Collaboration & Team Review Tools",
      description: "Work seamlessly with your team through built-in collaboration features and review workflows.",
      features: ["Real-time collaboration", "Comment system", "Version control"]
    },
    {
      icon: "/images/features icon (6).png",
      title: "Script Editing & Version History",
      description: "Built-in script editor with version control to track changes and maintain project history.",
      features: ["Script editor", "Version tracking", "Change history"]
    }
  ];

  return (
    <div className="pt-16">
      <section className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-manrope font-bold text-4xl md:text-6xl mb-6 gradient-text">
              Powerful Features
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to transform scripts into professional visual storyboards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                features={feature.features}
                delay={index + 1}
              />
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-20"
          >
            <div className="glass-card rounded-xl p-12 max-w-4xl mx-auto"style={{ backgroundImage: "url('./images/ready to transform you script.png')" }}>
              <h2 className="font-manrope font-bold text-3xl mb-6">Ready to Transform Your Scripts?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of creators who are already using AI to bring their stories to life.
              </p>
               <a href="https://app.dreammachine-ai.com/"><AnimatedButton
                variant="accent"
                className="px-8 py-4 text-lg neon-glow"
                data-testid="button-start-creating"
              >
                Start Creating Now
              </AnimatedButton> </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
