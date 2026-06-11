import { motion } from "framer-motion";
import { Search, PenTool, Layout, Code2, CheckCircle2, Rocket, Headset } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    icon: Search,
    description: "Deep dive into business objectives, technical constraints, and product vision to establish clear parameters."
  },
  {
    title: "Planning",
    icon: PenTool,
    description: "Architectural design, technology selection, and roadmap creation for a scalable foundation."
  },
  {
    title: "Design",
    icon: Layout,
    description: "Creating intuitive interfaces and mapping optimal user journeys focused on conversion and usability."
  },
  {
    title: "Development",
    icon: Code2,
    description: "Rigorous, clean engineering using modern frameworks and best practices for robust performance."
  },
  {
    title: "Testing",
    icon: CheckCircle2,
    description: "Comprehensive QA, security audits, and performance optimization across all target environments."
  },
  {
    title: "Deployment",
    icon: Rocket,
    description: "Seamless launch with CI/CD pipelines, zero-downtime deployment, and infrastructure scaling."
  },
  {
    title: "Support",
    icon: Headset,
    description: "Ongoing maintenance, monitoring, and iteration to ensure long-term stability and growth."
  }
];

export function Process() {
  return (
    <section id="process" className="py-32 relative bg-background/80 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">How We Work</span>
            <div className="w-6 h-px bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Engineering Process
          </h2>
          <p className="text-lg text-muted-foreground">
            A systematic, predictable approach to building complex digital products. No guesswork, just execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group relative glass-card p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300 overflow-hidden hover:bg-white/[0.02]"
            >
              {/* Big number watermark */}
              <div className="absolute top-4 right-6 text-7xl font-black text-white/[0.04] group-hover:text-primary/10 transition-colors duration-500 leading-none select-none">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <step.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
