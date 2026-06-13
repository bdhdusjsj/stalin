import { motion } from "framer-motion";
import {Globe, Code, Cpu, Palette } from "lucide-react";

const credentials = [
  { title: "Website Development", icon: Globe, desc: "Building responsive and modern web applications." },
  { title: "Web Design", icon: Palette, desc: "Building responsive and modern web applications." },
  { title: "Software Development", icon: Code, desc: "Years of building scalable systems." },
  { title: "AI Development", icon: Cpu, desc: "Specialized in LLMs & AI agents." },
];

export function Trust() {
  return (
    <section className="py-20 border-t border-white/5 relative bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Credentials & Foundation</span>
            <div className="w-6 h-px bg-primary" />
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {credentials.map((cred, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-center gap-3 px-5 py-3 glass-card rounded-full border-white/5 hover:border-primary/30 transition-colors"
            >
              <cred.icon size={18} className="text-primary" />
              <span className="text-sm font-medium text-white/90">{cred.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
