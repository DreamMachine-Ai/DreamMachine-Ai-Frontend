import { motion } from "framer-motion";
import { Upload, Brain, Eye, Download, Clock, Users, CheckCircle, Loader } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Upload or Type Your Script",
      description: "Start by uploading your existing script file or use our built-in editor to write directly in the platform. Our system supports all major screenplay formats.",
      features: ["Upload files", "Built-in editor", "Format validation"],
      content: (
        <div className="glass-card rounded-xl p-6">
          <div className="bg-secondary rounded-lg p-6 font-mono text-sm">
            <div className="text-muted-foreground mb-2">FADE IN:</div>
            <div className="mb-2">EXT. COFFEE SHOP - MORNING</div>
            <div className="mb-2">A quaint coffee shop with large windows. EMMA (25) sits at a corner table, typing on her laptop.</div>
            <div className="text-accent">EMMA looks up as the doorbell chimes...</div>
            <div className="text-muted-foreground mt-4 text-xs">✓ Script validated and ready for processing</div>
          </div>
        </div>
      )
    },
    {
      number: 2,
      title: "AI Analyzes and Converts Script",
      description: "Our advanced AI engine processes your script, identifying characters, actions, settings, and camera directions to create accurate visual representations.",
      features: ["AI analysis", "Scene detection", "Character mapping"],
      content: (
        <div className="glass-card rounded-xl p-6">
          <div className="bg-secondary rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-accent">AI Processing</h4>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <CheckCircle className="text-green-400 mr-2" size={16} />
                Scene breakdown complete
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-green-400 mr-2" size={16} />
                Characters identified: Emma, Background extras
              </div>
              <div className="flex items-center">
                <Loader className="text-accent mr-2 animate-spin" size={16} />
                Generating visual frames...
              </div>
              <div className="flex items-center text-muted-foreground">
                <Clock className="mr-2" size={16} />
                Estimated time: 45 seconds
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      number: 3,
      title: "Review & Customize",
      description: "Review the generated storyboards and rough animations. Customize visual styles, adjust scenes, and add annotations to perfect your vision.",
      features: ["Preview frames", "Style options", "Customization"],
      content: (
        <div className="glass-card rounded-xl p-6">
          <h4 className="font-semibold text-accent mb-4">Generated Storyboard Preview</h4>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
              alt="Coffee shop scene" 
              className="rounded-lg" 
            />
            <img 
              src="https://images.unsplash.com/photo-1525253013412-55c1a69a5738?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
              alt="Woman working on laptop" 
              className="rounded-lg" 
            />
            <img 
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
              alt="Cafe door entrance" 
              className="rounded-lg" 
            />
            <img 
              src="https://images.unsplash.com/photo-1525253013412-55c1a69a5738?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
              alt="Woman looking up" 
              className="rounded-lg" 
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">4 frames generated</span>
            <button className="text-accent hover:underline">Customize Style</button>
          </div>
        </div>
      )
    },
    {
      number: 4,
      title: "Export, Share, or Iterate",
      description: "Download your storyboards in your preferred format, share with your team for collaboration, or continue iterating to refine your vision.",
      features: ["Multiple formats", "Team sharing", "Iterate & improve"],
      content: (
        <div className="glass-card rounded-xl p-6">
          <h4 className="font-semibold text-accent mb-4">Export Options</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center mr-3">
                  <span className="text-white text-xs font-bold">PDF</span>
                </div>
                <span>High-Resolution PDF</span>
              </div>
              <button className="text-accent hover:underline text-sm">Download</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center mr-3">
                  <span className="text-white text-xs font-bold">MP4</span>
                </div>
                <span>Animated MP4</span>
              </div>
              <button className="text-accent hover:underline text-sm">Download</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center">
                <Users className="text-green-400 mr-3" size={24} />
                <span>Share with Team</span>
              </div>
              <button className="text-accent hover:underline text-sm">Share</button>
            </div>
          </div>
        </div>
      )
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
              How It Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform your scripts into visual storyboards in four simple steps
            </p>
          </motion.div>

          {/* Interactive Process Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-border hidden lg:block" />

            {/* Steps */}
            <div className="space-y-20">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="lg:w-1/2"
                  >
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-xl mr-4">
                        {step.number}
                      </div>
                      <h3 className="font-manrope font-bold text-2xl">{step.title}</h3>
                    </div>
                    <p className="text-lg text-muted-foreground mb-6">{step.description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      {step.features.map((feature, featureIndex) => (
                        <span key={featureIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-accent rounded-full mr-2" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="lg:w-1/2"
                    data-testid={`step-${step.number}-content`}
                  >
                    {step.content}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-20"
          >
            <div className="glass-card rounded-xl p-12 max-w-4xl mx-auto">
              <h2 className="font-manrope font-bold text-3xl mb-6">Ready to See Your Script Come to Life?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Start your free trial and transform your first script in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <AnimatedButton
                  variant="accent"
                  className="px-8 py-4 text-lg neon-glow"
                  data-testid="button-start-free-trial"
                >
                  Start Free Trial
                </AnimatedButton>
                <AnimatedButton
                  variant="outline"
                  className="px-8 py-4 text-lg"
                  data-testid="button-watch-demo"
                >
                  Watch Demo
                </AnimatedButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
