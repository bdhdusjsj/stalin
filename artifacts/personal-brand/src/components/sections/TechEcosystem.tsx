import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiNodedotjs, SiLaravel, SiPhp, SiPython,
  SiOpenai, SiPostgresql, SiMysql, SiMongodb, SiSupabase, SiFirebase,
  SiGithub, SiDocker, SiFigma, SiVercel
} from "react-icons/si";
import { BrainCircuit, Bot, Sparkles } from "lucide-react";

const techCategories = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" }
    ]
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" }
    ]
  },
  {
    title: "AI & Data",
    items: [
      { name: "OpenAI", icon: SiOpenai, color: "#412991" },
      { name: "Claude API", icon: BrainCircuit, color: "#D97757" },
      { name: "AI Agents", icon: Bot, color: "#6366f1" },
      { name: "RAG Systems", icon: Sparkles, color: "#eab308" }
    ]
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" }
    ]
  },
  {
    title: "Tools & Ops",
    items: [
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" }
    ]
  }
];

export function TechEcosystem() {
  return (
    <section className="py-32 relative overflow-hidden section-alt">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Technical Expertise</span>
            <div className="w-6 h-px bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Technology Ecosystem
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive, modern stack selected for performance, scale, and developer velocity.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {techCategories.map((category, idx) => (
            <div key={category.title} className="relative">
              {/* Category divider line */}
              <div className="absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />
              
              <div className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`w-full md:w-1/3 flex ${idx % 2 !== 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  <h3 className="text-2xl font-bold text-white relative">
                    <span className="text-primary mr-2">0{idx + 1}.</span>
                    {category.title}
                  </h3>
                </div>
                
                <div className="w-full md:w-2/3">
                  <div className="flex flex-wrap gap-4">
                    {category.items.map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        whileHover={{ y: -5, scale: 1.05 }}
                        className="group flex items-center gap-3 px-5 py-4 rounded-xl glass-card border border-white/5 hover:border-white/20 transition-all duration-300"
                      >
                        <item.icon 
                          size={24} 
                          className="text-white/60 group-hover:text-white transition-colors duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]"
                          style={{ filter: `drop-shadow(0 0 8px ${item.color}40)` }}
                        />
                        <span className="font-medium text-white/80 group-hover:text-white">{item.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
