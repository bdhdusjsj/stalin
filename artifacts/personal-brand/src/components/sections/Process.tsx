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

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:left-1/2 md:-ml-px hidden sm:block" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-8 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Center Node */}
                <div className="absolute left-8 md:left-1/2 w-16 h-16 -translate-x-1/2 rounded-full glass-card border border-primary/30 flex items-center justify-center z-10 hidden sm:flex">
                  <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center border border-white/10 relative">
                    <step.icon size={20} className="text-primary" />
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 rounded-full border border-primary/50 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  </div>
                </div>

                {/* Content Box */}
                <div className={`w-full sm:w-[calc(100%-5rem)] md:w-1/2 flex ${idx % 2 === 0 ? "md:justify-start pl-0 sm:pl-16 md:pl-16" : "md:justify-end pr-0 sm:pr-0 md:pr-16"}`}>
                  <div className="glass-card p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300 w-full hover:bg-white/[0.03]">
                    <div className="flex items-center gap-4 mb-4 sm:hidden">
                      <div className="w-10 h-10 rounded-full glass border border-primary/30 flex items-center justify-center">
                        <step.icon size={16} className="text-primary" />
                      </div>
                      <span className="text-primary font-bold text-lg">0{idx + 1}</span>
                    </div>
                    <div className="hidden sm:block mb-2 text-primary font-bold tracking-widest text-sm">STEP 0{idx + 1}</div>
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
