import { Github, Linkedin, Mail } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-12 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a
              href="#hero"
              className="text-2xl font-bold tracking-tighter text-white mb-4 block"
            >
              STALIN<span className="text-primary">.</span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Building Intelligent Digital Products With AI, Modern Software &
              Automation.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/stalinsolanki"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass-card text-muted-foreground hover:text-white hover:border-primary/50 transition-all"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/stalin-solanki-8214a228a"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass-card text-muted-foreground hover:text-white hover:border-primary/50 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/stalinsolanki"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass-card text-muted-foreground hover:text-white hover:border-primary/50 transition-all"
                aria-label="Instagram"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href="mailto:stalinsolanki31@gmail.com"
                className="p-2 rounded-full glass-card text-muted-foreground hover:text-white hover:border-primary/50 transition-all"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://wa.me/919173140760?text=Hi%20Stalin%2C%20let%27s%20connect%20about%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass-card text-muted-foreground hover:text-white hover:border-primary/50 transition-all"
                aria-label="WhatsApp"
              >
                <SiWhatsapp size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  AI Solutions
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Software Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  SaaS Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Technology Consulting
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Stalin Solanki. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
