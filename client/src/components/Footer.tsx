import { Brain, Twitter, Linkedin, Youtube, Github, Facebook } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const Links = [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "How-It-Works", href: "/how-it-works" },
    { label: "About", href: "/about" },
  ];

  const Explore = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and condition", href: "/terms" },
    // { label: "Careers", href: "#" },
    // { label: "Press", href: "#" },
    // { label: "Contact", href: "/about" },
  ];

  return (
    <footer className="bg-primary py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4  mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img src="./images/logo.png" alt="DreamMachine AI Logo" className="h-32 w-44" />
            </div> 
            <p className="text-muted-foreground mb-6 max-w-md">
              Transforming scripts into visual storyboards with the power of artificial intelligence. 
              Accelerate your creative workflow and bring your stories to life.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://twitter.com/" 
                className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                data-testid="social-twitter"
                target="_blank" rel="noopener noreferrer"
              >
                <Twitter className="text-foreground w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/dream-machine-ai" 
                className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                data-testid="social-linkedin"
                target="_blank" rel="noopener noreferrer"
              >
                <Linkedin className="text-foreground w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@DMachineAI" 
                className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                data-testid="social-youtube"
                target="_blank" rel="noopener noreferrer"
              >
                <Youtube className="text-foreground w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/dreamachineAI" 
                className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                data-testid="social-facebook"
                target="_blank" rel="noopener noreferrer"
              >
                <Facebook className="text-foreground w-5 h-5" />
              </a>
              <a href="https://www.pinterest.com/DreamMachineAI/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"><img src="./images/41.png" alt="Pinterest" className="text-foreground w-8 h-8" /></a>
              <a href="https://www.f6s.com/dream-machine-ai" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"><img src="./images/39.png" alt="F6S" className="text-foreground w-8 h-8" /></a>
              <a href="https://www.crunchbase.com/organization/dream-machine-ai" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"><img src="./images/40.png" alt="Crunchbase" className="text-foreground w-8 h-8" /></a>
            </div>
          </div>
          {/* Product Links */}
          <div className="mt-16">
            <h3 className="font-manrope font-semibold text-lg mb-4">Links</h3>
            <ul className="space-y-2">
              {Links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors"
                    data-testid={`footer-product-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Company Links */}
          <div className="mt-16">
            <h3 className="font-manrope font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              {Explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors"
                    data-testid={`footer-company-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2024 DreamMachine AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}