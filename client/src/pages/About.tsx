import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Bot, Send } from "lucide-react";
import TeamMember from "@/components/TeamMember";
import AnimatedButton from "@/components/AnimatedButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRef, useState as useReactState } from "react";
import ReCaptchaV2 from "@/components/ReCaptchaV2";

export default function About() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-Founder",
      description: "Former Pixar storyboard artist with 10+ years in animation and a passion for AI-driven creativity.",
      imageUrl: "./images/meet our teem (3).png"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      description: "Former Google AI researcher specializing in computer vision and natural language processing.",
      imageUrl: "./images/meet our teem.png"
    },
    {
      name: "Emma Thompson",
      role: "Creative Director",
      description: "Award-winning visual storyteller and former Netflix content creator with expertise in cinematic design.",
      imageUrl: "./images/meet our teem (4).png"
    },
    {
      name: "David Kim",
      role: "Lead Engineer",
      description: "Full-stack engineer with experience at Tesla and SpaceX, specializing in scalable AI systems.",
      imageUrl: "./images/meet our teem (2).png"
    }
  ];

  const advisors = [
    {
      name: "Robert Wilson",
      role: "Former Disney VP of Animation",
      description: "35+ years in animation, oversaw production of multiple Oscar-winning films.",
      imageUrl: "./images/our advisor.png"
    },
    {
      name: "Dr. Lisa Zhang",
      role: "AI Ethics Researcher, Stanford",
      description: "Leading expert in responsible AI development and creative applications.",
      imageUrl: "./images/our advisor (2).png"
    },
    {
      name: "Michael Garcia",
      role: "Partner, Andreessen Horowitz",
      description: "Investor in creative technology companies and entertainment platforms.",
      imageUrl: "./images/our advisor (3).png"
    }
  ];



  const [recaptchaToken, setRecaptchaToken] = useReactState<string | null>(null);
  const recaptchaRef = useRef<any>(null);
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-16">
      <section className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h1 className="font-manrope font-bold text-4xl md:text-6xl mb-8 gradient-text">
              About DreamMachine AI
            </h1>
            <div className="max-w-4xl mx-auto">
              <h2 className="font-manrope font-semibold text-2xl md:text-3xl mb-6">
                Accelerating Creative Production with AI-Driven Visualization
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We believe that every great story deserves to be visualized beautifully. DreamMachine AI bridges 
                the gap between written scripts and visual storytelling, empowering creators to bring their 
                narratives to life faster than ever before.
              </p>
            </div>
          </motion.div>

          {/* Company Story */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-manrope font-bold text-3xl mb-6">Our Story</h3>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 2023 by a team of filmmakers, AI researchers, and creative technologists, 
                  DreamMachine AI was born from a simple frustration: the time-consuming process of 
                  translating scripts into visual concepts.
                </p>
                <p>
                  Our founders spent countless hours in pre-production, manually creating storyboards and 
                  animatics. They envisioned a world where artificial intelligence could understand narrative 
                  context and generate professional-quality visual representations in minutes, not weeks.
                </p>
                <p>
                  Today, we're proud to serve thousands of creators worldwide, from independent filmmakers 
                  to major studios, helping them accelerate their creative workflows and focus on what 
                  matters most: telling great stories.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="./images/our story.png" 
                alt="Creative studio workspace" 
                className="rounded-xl shadow-2xl" 
              />
            </motion.div>
          </div>

          {/* Team Section */}
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-manrope font-bold text-3xl mb-12 text-center"
            >
              Meet Our Team
            </motion.h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <TeamMember
                  key={member.name}
                  name={member.name}
                  role={member.role}
                  description={member.description}
                  imageUrl={member.imageUrl}
                  delay={index + 1}
                />
              ))}
            </div>
          </div>

          {/* Advisors Section */}
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-manrope font-bold text-3xl mb-12 text-center"
            >
              Our Advisors
            </motion.h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              {advisors.map((advisor, index) => (
                <motion.div
                  key={advisor.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (index + 5) * 0.1 }}
                  className="glass-card rounded-xl p-6 text-center"
                  data-testid={`advisor-${index + 1}`}
                >
                  <div className="relative mb-6">
                    <img
                      src={advisor.imageUrl}
                      alt={`${advisor.name}, ${advisor.role}`}
                      className="w-24 h-24 rounded-full mx-auto object-cover"
                    />
                  </div>
                  <h4 className="font-manrope font-semibold text-lg mb-2">{advisor.name}</h4>
                  <p className="text-accent mb-3">{advisor.role}</p>
                  <p className="text-sm text-muted-foreground">{advisor.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-manrope font-bold text-3xl mb-8">Get In Touch</h3>
              
              <form onSubmit={async (e) => {
                e.preventDefault();
                if (!recaptchaToken) {
                  alert("Please complete the reCAPTCHA");
                  return;
                }
                await fetch("https://formspree.io/f/xjkelzpe", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    "g-recaptcha-response": recaptchaToken,
                  }),
                });
                // Reset reCAPTCHA after submit
                setRecaptchaToken(null);
                if ((window as any).grecaptcha && document.querySelector('.g-recaptcha')) {
                  (window as any).grecaptcha.reset();
                }
                // Optionally, show a success message or clear the form here
              }} className="space-y-6" data-testid="contact-form">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      data-testid="input-last-name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                    <SelectTrigger data-testid="select-subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="support">Support</SelectItem>
                      <SelectItem value="media">Media & Press</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    rows={5}
                    placeholder="Tell us about your project or inquiry..."
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    data-testid="textarea-message"
                  />
                </div>
                
                <ReCaptchaV2 siteKey="6Ld9u8UrAAAAAFpgHo_1DbCD2GyeQuWVMbc2ggs6" onChange={setRecaptchaToken} />
                <AnimatedButton
                  type="submit"
                  variant="accent"
                  className="w-full py-3 neon-glow"
                  data-testid="button-send-message"
                >
                  Send Message
                </AnimatedButton>
              </form>
            </motion.div>

            {/* Contact Info & Chatbot */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card rounded-xl p-8 mb-8">
                <h4 className="font-manrope font-semibold text-xl mb-6">Contact Information</h4>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <Mail className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">contact@DreamMachine-Ai.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <Phone className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">+17755174894</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <MapPin className="text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-muted-foreground">980 S Hobart Blvd, Los Angeles, CA 90006, United States</p>
                    </div>
                  </div>
                </div>
              </div>

               {/* Chatbot Placeholder
              <div className="glass-card rounded-xl p-8 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-manrope font-semibold text-lg">AI Assistant</h4>
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                </div>
                
                <div className="bg-secondary rounded-lg p-4 mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="text-accent-foreground text-sm" />
                    </div>
                    <div>
                      <p className="text-sm">
                        Hi! I'm here to help answer any questions about DreamMachine AI. How can I assist you today?
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Input
                    type="text"
                    placeholder="Type your question..."
                    className="flex-1 text-sm"
                    data-testid="input-chatbot"
                  />
                  <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm hover:scale-105 transition-all duration-300">
                    <Send size={16} />
                  </button>
                </div>
              </div>

            
              <div className="glass-card rounded-xl p-8">
                <h4 className="font-manrope font-semibold text-lg mb-4">Schedule a Demo</h4>
                <p className="text-muted-foreground mb-6">
                  See DreamMachine AI in action with a personalized demo for your team.
                </p>
                <AnimatedButton
                  variant="outline"
                  className="w-full py-3"
                  data-testid="button-book-demo"
                >
                  Book Demo Call
                </AnimatedButton>
              </div> */}
            </motion.div>
          </div> 
        </div>
      </section>
    </div>
  );
}
