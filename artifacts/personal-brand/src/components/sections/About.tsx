import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Trophy, Users, Zap } from "lucide-react";

function AnimatedCounter({ value, text }: { value: number, text: React.ReactNode }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, value, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [count, value]);

  return (
    <div className="glass-card px-4 py-2 rounded-lg border border-white/10 backdrop-blur-md">
      <div className="text-2xl font-bold text-white flex items-center">
        <motion.span>{rounded}</motion.span>
        {typeof value === 'number' && value === 100 ? '%' : '+'}
      </div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{text}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden dot-grid section-glow-left">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-square max-w-md mx-auto rounded-2xl glass border border-white/10 relative overflow-hidden group flex items-center justify-center">
                {/* Abstract portrait placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-background flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJ0cmFuc3BhcmVudCIvPgo8Y2lyY2xlIGN4PSI0IiBjeT0iNCIgcj0iMC41IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz4KPC9zdmc+')] opacity-50" />
                  <div className="w-64 h-64 bg-primary/30 rounded-full blur-[80px]" />
                </div>
                
                {/* Floating skill tags */}
                {["React", "AI", "Node.js", "TypeScript", "Python"].map((skill, i) => (
                  <motion.div
                    key={skill}
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, i % 2 === 0 ? 5 : -5, 0]
                    }}
                    transition={{ 
                      duration: 4 + i, 
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.5
                    }}
                    className={`absolute px-4 py-2 rounded-full glass-card text-sm font-medium border-white/10 z-20 ${
                      i === 0 ? "top-10 left-10" :
                      i === 1 ? "top-20 right-10" :
                      i === 2 ? "bottom-20 left-12" :
                      i === 3 ? "bottom-12 right-12" :
                      "top-1/2 -translate-y-1/2 right-4"
                    }`}
                  >
                    {skill}
                  </motion.div>
                ))}

                {/* Overlay stats */}
                <div className="absolute bottom-6 left-6 right-6 z-30 flex justify-between">
                  <AnimatedCounter value={5} text="Years Active" />
                  <AnimatedCounter value={100} text="Delivery" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-6 h-px bg-primary" />
                <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">About Me</span>
                <div className="w-6 h-px bg-primary" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
                Consultant. Engineer. <br/>
                <span className="text-primary">Problem Solver.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground mb-10 leading-relaxed">
                <p>
                  I bridge the gap between complex business requirements and elegant technical execution. As a senior technology consultant and software engineer, I focus on delivering tangible ROI through code.
                </p>
                <p>
                  My background combining Computer Applications (BCA) and Law provides a unique analytical framework. I don't just write code; I architect systems that align with strict regulatory constraints, business logic, and long-term scalability goals.
                </p>
                <p>
                  Whether it's implementing autonomous AI agents to slash operational costs, or building high-concurrency SaaS platforms from scratch, my approach is rooted in engineering excellence and pragmatic problem-solving.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { icon: Zap, label: "Fast Execution", desc: "Agile iterations" },
                  { icon: Users, label: "Client-Centric", desc: "Clear communication" },
                  { icon: Trophy, label: "Premium Quality", desc: "Robust architecture" }
                ].map((trait, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2">
                      <trait.icon size={20} />
                    </div>
                    <h4 className="text-white font-bold">{trait.label}</h4>
                    <p className="text-sm text-muted-foreground">{trait.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
