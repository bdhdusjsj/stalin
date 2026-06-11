import { motion } from "framer-motion";
import { Mail, Linkedin, MessageCircle, Send, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "stalinsolanki31@gmail.com",
    href: "mailto:stalinsolanki31@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/stalin-solanki-8214a228a",
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/stalinsolanki",
    href: "https://github.com/stalinsolanki",
    external: true,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 91731 40760",
    href: "https://wa.me/919173140760",
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-background border-t border-white/5 overflow-hidden dot-grid">
      {/* Background glows */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — CTA + contact links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="w-6 h-px bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Get In Touch</span>
              <div className="w-6 h-px bg-primary" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              Let's Build Something <br />
              <span className="text-gradient">Exceptional.</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
              Available for freelance projects, technical consulting, and long-term partnerships. First consultation is free.
            </p>

            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 group w-fit"
                  data-testid={`link-contact-${link.label.toLowerCase()}`}
                >
                  <div className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300 flex-shrink-0">
                    <link.icon className="text-white/60 group-hover:text-primary transition-colors" size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{link.label}</div>
                    <div className="text-white/90 text-sm font-medium group-hover:text-primary transition-colors">
                      {link.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — message form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <form
              className="relative rounded-2xl overflow-hidden"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Card border glow */}
              <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none z-10" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative bg-white/[0.03] backdrop-blur-md p-8 md:p-10 flex flex-col gap-5">
                <div className="mb-1">
                  <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                  <p className="text-sm text-muted-foreground mt-1">I'll respond within 24 hours.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">Name</label>
                    <Input
                      data-testid="input-contact-name"
                      placeholder="Your name"
                      className="bg-white/5 border-white/10 text-white h-11 placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:border-primary/40 transition-colors rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">Email</label>
                    <Input
                      data-testid="input-contact-email"
                      type="email"
                      placeholder="your@email.com"
                      className="bg-white/5 border-white/10 text-white h-11 placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:border-primary/40 transition-colors rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">Subject</label>
                  <Input
                    data-testid="input-contact-subject"
                    placeholder="What's this about?"
                    className="bg-white/5 border-white/10 text-white h-11 placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:border-primary/40 transition-colors rounded-xl"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">Project Details</label>
                  <Textarea
                    data-testid="input-contact-message"
                    placeholder="Tell me about your project — goals, timeline, and budget..."
                    className="bg-white/5 border-white/10 text-white min-h-[130px] resize-none placeholder:text-white/20 focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:border-primary/40 transition-colors rounded-xl"
                  />
                </div>

                <Button
                  data-testid="button-contact-submit"
                  type="submit"
                  size="lg"
                  className="w-full h-13 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white font-bold text-base transition-all rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-2 mt-1"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
