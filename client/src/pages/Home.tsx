import { motion } from "framer-motion";
import { ArrowRight, Brain, Film, Download } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-background to-secondary opacity-60" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-manrope font-bold text-4xl md:text-6xl lg:text-7xl mb-6"
            >
              Transform Your Script Into
              <motion.span
                className="gradient-text block animate-morph"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Storyboards Instantly
              </motion.span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            >
              AI generates visual storyboards and rough animations directly from your script to bring your ideas to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <AnimatedButton
                variant="accent"
                className="px-8 py-4 text-lg neon-glow"
                data-testid="button-generate-storyboard"
              >
                Generate Storyboard Now
              </AnimatedButton>
              <AnimatedButton
                variant="outline"
                className="px-8 py-4 text-lg"
                data-testid="button-see-how-it-works"
              >
                See How It Works
              </AnimatedButton>
            </motion.div>
          </div>

          {/* Animated Script to Storyboard Demo */}
          <div className="relative max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Script Input */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="font-manrope font-semibold text-xl mb-4 text-accent">Your Script</h3>
                <div className="bg-secondary rounded-lg p-4 font-mono text-sm">
                  <div className="text-muted-foreground mb-2">FADE IN:</div>
                  <div className="mb-2">EXT. CITY STREET - DAY</div>
                  <div className="mb-2 text-accent">SARAH walks down a busy street, checking her phone.</div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 2, duration: 2 }}
                    className="overflow-hidden"
                  >
                    The camera follows her movement...
                  </motion.div>
                </div>
              </motion.div>

              {/* Arrow Animation */}
              <div className="hidden md:flex justify-center">
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="text-accent text-3xl" />
                </motion.div>
              </div>

              {/* Generated Storyboard */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="font-manrope font-semibold text-xl mb-4 text-accent">AI Generated Storyboard</h3>
                <div className="grid grid-cols-2 gap-2">
                  <img 
                    src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Storyboard frame 1" 
                    className="rounded-lg opacity-80" 
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Storyboard frame 2" 
                    className="rounded-lg opacity-80" 
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Storyboard frame 3" 
                    className="rounded-lg opacity-80" 
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Storyboard frame 4" 
                    className="rounded-lg opacity-80" 
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute top-20 left-10"
        >
          <div className="w-16 h-16 bg-accent opacity-20 rounded-full blur-xl" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          className="absolute bottom-20 right-10"
        >
          <div className="w-24 h-24 bg-primary opacity-30 rounded-full blur-xl" />
        </motion.div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-manrope font-bold text-3xl md:text-5xl mb-6">Powered by Advanced AI</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your creative vision into visual reality with cutting-edge artificial intelligence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Script Analysis",
                description: "Advanced natural language processing understands your script's visual elements, emotions, and cinematic requirements."
              },
              {
                icon: Film,
                title: "Visual Generation",
                description: "Create professional storyboard frames and rough animations that capture the essence of your narrative vision."
              },
              {
                icon: Download,
                title: "Export & Share",
                description: "Export your storyboards as PDFs, animated GIFs, or MP4 videos for seamless collaboration and presentation."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-card rounded-xl p-8 text-center transition-all duration-300"
                data-testid={`feature-highlight-${index + 1}`}
              >
                <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="text-accent-foreground text-2xl" size={32} />
                </div>
                <h3 className="font-manrope font-semibold text-xl mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Preview Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-manrope font-bold text-3xl md:text-5xl mb-6">See It In Action</h2>
            <p className="text-xl text-muted-foreground">Real examples of scripts transformed into visual stories</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-xl p-8"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-manrope font-semibold text-2xl mb-4">Action Sequence</h3>
                <div className="bg-secondary rounded-lg p-4 mb-6 font-mono text-sm">
                  <div className="text-accent">
                    CHASE SCENE - The hero runs through narrow alleyways, jumping over obstacles...
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Generated in 30s</span>
                  <span>12 frames</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Action storyboard 1" 
                  className="rounded-lg" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Action storyboard 2" 
                  className="rounded-lg" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Action storyboard 3" 
                  className="rounded-lg" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Action storyboard 4" 
                  className="rounded-lg" 
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
