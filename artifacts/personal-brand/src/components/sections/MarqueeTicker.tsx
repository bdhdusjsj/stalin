import { motion } from "framer-motion";

const items = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "OpenAI APIs", "Claude API", "AI Agents", "RAG Systems", "Python",
  "Supabase", "Tailwind CSS", "Laravel", "Docker", "Vercel",
  "Full Stack Development", "AI Integration", "SaaS Architecture",
];

export function MarqueeTicker() {
  const doubled = [...items, ...items];
  return (
    <div className="relative py-6 border-y border-white/5 bg-background/80 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
            <span className="text-sm font-medium text-white/40 tracking-widest uppercase">{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
