import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

function AnimatedCounter({ value, text, delay = 0 }: { value: number, text: React.ReactNode, delay?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, value, { duration: 2, delay, ease: "easeOut" });
    return animation.stop;
  }, [count, value, delay]);

  return (
    <div className="flex flex-col">
      <div className="text-3xl font-bold text-white flex items-center">
        <motion.span>{rounded}</motion.span>
        <span>+</span>
      </div>
      <div className="text-xs text-muted-foreground leading-tight">{text}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-50 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] opacity-50 mix-blend-screen" />
        <div className="absolute inset-0 noise-overlay mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Available for new projects</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              Building Intelligent <br />
              <span className="text-gradient">Digital Products</span> <br />
              With AI & Software.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              I help businesses, startups and professionals build scalable websites, AI-powered systems and custom software solutions that drive growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-white text-black hover:bg-primary hover:text-white rounded-full px-8 h-14 text-base font-semibold group">
                <a href="#contact" className="flex items-center gap-2">
                  Book Consultation
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-semibold border-white/10 text-white hover:bg-white/5 hover:text-white">
                <a href="#projects">View Work</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:block overflow-visible"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Abstract decorative elements simulating a professional portrait placeholder */}
              <div className="absolute inset-0 rounded-2xl glass-card overflow-hidden border-white/10 p-2 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-cyan-500/10 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" />
                  <motion.div 
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                    className="relative z-10 w-48 h-48 rounded-full bg-gradient-to-tr from-primary to-cyan-400 blur-2xl opacity-40"
                  />
                  {/* Silhouette outline */}
                  <svg className="absolute bottom-0 w-3/4 h-3/4 text-white/5 drop-shadow-2xl" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -left-12 top-1/4 glass-card px-4 py-3 rounded-xl flex items-center gap-3 border-white/10 z-20"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">AI</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">AI Engineer</div>
                  <div className="text-xs text-muted-foreground">Specialist</div>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute -right-8 bottom-1/3 glass-card px-4 py-3 rounded-xl flex items-center gap-3 border-white/10 z-20"
              >
                <AnimatedCounter value={50} text={<>Projects<br/>Delivered</>} delay={0.8} />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -8, 0] }} 
                transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }}
                className="absolute right-0 -top-8 glass-card px-4 py-3 rounded-xl flex items-center gap-3 border-white/10 z-20"
              >
                <AnimatedCounter value={20} text={<>Happy<br/>Clients</>} delay={1.2} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary/70 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
