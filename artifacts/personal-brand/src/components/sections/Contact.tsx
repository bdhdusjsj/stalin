import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-32 relative bg-background border-t border-white/5 overflow-hidden dot-grid"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-6 h-px bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Get In Touch
              </span>
              <div className="w-6 h-px bg-primary" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Let's Build Something <br />
              <span className="text-gradient">Exceptional.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md leading-relaxed">
              Available for freelance opportunities, technical consulting, and
              challenging engineering projects.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:stalinsolanki31@gmail.com"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <Mail
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    stalinsolanki31@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/stalin-solanki-8214a228a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <Linkedin
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">LinkedIn</div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    Connect on LinkedIn
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/919173140760?text=Hi%20Stalin%2C%20I%20found%20your%20portfolio%20and%20I%E2%80%99d%20like%20to%20discuss%20a%20potential%20project%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <MessageCircle
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">WhatsApp</div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    +91 91731 40760
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              className="glass-card p-8 md:p-10 rounded-2xl border border-white/10 flex flex-col gap-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="text-2xl font-bold text-white mb-2">
                Send a Message
              </h3>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">
                  Name
                </label>
                <Input
                  placeholder="John Doe"
                  className="bg-white/5 border-white/10 text-white h-12 focus-visible:ring-primary/50 focus-visible:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="john@company.com"
                  className="bg-white/5 border-white/10 text-white h-12 focus-visible:ring-primary/50 focus-visible:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">
                  Project Details
                </label>
                <Textarea
                  placeholder="Tell me about your project goals, timeline, and budget..."
                  className="bg-white/5 border-white/10 text-white min-h-[150px] resize-none focus-visible:ring-primary/50 focus-visible:border-primary/50"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-14 bg-white text-black hover:bg-primary hover:text-white mt-2 font-bold text-base transition-all rounded-xl"
              >
                Send Inquiry <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
