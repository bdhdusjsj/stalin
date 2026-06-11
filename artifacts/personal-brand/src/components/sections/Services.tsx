import { motion } from "framer-motion";
import { Brain, Code2, Globe, Database, Cpu, Search, ArrowRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "AI Solutions",
    icon: Brain,
    description: "Custom AI chatbots, intelligent agents, and workflow automation tailored to your business needs.",
    tags: ["LLMs", "RAG", "Agents"]
  },
  {
    id: "02",
    title: "Software Development",
    icon: Code2,
    description: "End-to-end custom web applications and scalable software systems built with modern architecture.",
    tags: ["Full Stack", "Scalable", "Custom"]
  },
  {
    id: "03",
    title: "Website Development",
    icon: Globe,
    description: "Modern, responsive, and conversion-focused websites that elevate your brand and drive results.",
    tags: ["Performant", "SEO", "Responsive"]
  },
  {
    id: "04",
    title: "SaaS Development",
    icon: Database,
    description: "Subscription-based platforms architected for multi-tenancy, security, and high availability.",
    tags: ["Stripe", "Multi-tenant", "Auth"]
  },
  {
    id: "05",
    title: "Business Automation",
    icon: Cpu,
    description: "Workflow optimization and process automation to save hours of manual labor and reduce costs.",
    tags: ["Zapier", "Scripts", "Efficiency"]
  },
  {
    id: "06",
    title: "Technology Consulting",
    icon: Search,
    description: "Strategic guidance on technology selection, digital transformation, and system architecture.",
    tags: ["Strategy", "Architecture", "Audit"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">What I Do</span>
            <div className="w-6 h-px bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Expertise & Capabilities
          </h2>
          <p className="text-lg text-muted-foreground">
            Delivering high-impact technical solutions designed to solve complex business problems and scale operations.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl glass-card overflow-hidden hover:bg-white/[0.04] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-primary/60 after:to-transparent after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-500"
            >
              <div className="absolute top-0 right-0 p-8 text-6xl font-black text-white/5 group-hover:text-primary/10 transition-colors duration-500 pointer-events-none">
                {service.id}
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/30 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300">
                <service.icon className="text-white group-hover:text-primary transition-colors" size={24} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-white/70 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-primary font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
