import { motion } from "framer-motion";
import { Trophy, Users, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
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
              <div className="aspect-[3/4] rounded-2xl glass border border-white/10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-10 pointer-events-none" />
                
                {/* Abstract portrait placeholder with glowing core */}
                <div className="w-full h-full bg-gradient-to-br from-background via-background to-primary/20 flex items-center justify-center relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
                  </div>
                  
                  {/* Stylized geometric figure */}
                  <div className="relative z-20 w-48 h-64 border border-white/10 rounded-full flex flex-col items-center justify-end overflow-hidden backdrop-blur-md bg-white/5">
                    <div className="w-24 h-24 rounded-full border border-white/20 mb-4 bg-white/5" />
                    <div className="w-40 h-32 border-t border-white/20 rounded-t-[40px] bg-white/5" />
                  </div>
                </div>

                {/* Overlay stats */}
                <div className="absolute bottom-6 left-6 right-6 z-30 flex justify-between">
                  <div className="glass-card px-4 py-2 rounded-lg border border-white/10 backdrop-blur-md">
                    <div className="text-2xl font-bold text-white">5+</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div className="glass-card px-4 py-2 rounded-lg border border-white/10 backdrop-blur-md">
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Delivery</div>
                  </div>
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
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
                Consultant. Engineer. <br/>
                <span className="text-primary">Problem Solver.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground mb-10 leading-relaxed">
                <p>
                  I bridge the gap between complex business requirements and elegant technical execution. As a senior technology consultant and software engineer, I focus on delivering tangible ROI through code.
                </p>
                <p>
                  My background combining Computer Applications (BCA) and Law (LL.B) provides a unique analytical framework. I don't just write code; I architect systems that align with strict regulatory constraints, business logic, and long-term scalability goals.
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
