import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Women Safety Platform",
    category: "Web App & Real-time Systems",
    description: "A critical safety platform featuring emergency alerts, trusted guardian notifications, and real-time location sharing to ensure user security.",
    tags: ["React", "Node.js", "WebSockets", "Geolocation"],
    imageStyle: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack Application",
    description: "A robust e-commerce solution with secure authentication, payment gateway integration, and comprehensive order management dashboard.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    imageStyle: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Social Media Platform",
    category: "Interactive Platform",
    description: "Feature-rich social networking application supporting real-time posts, live chat functionality, and complex user interaction models.",
    tags: ["React", "Firebase", "Redux", "Framer Motion"],
    imageStyle: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "Rental Marketplace",
    category: "Two-Sided Marketplace",
    description: "A dynamic marketplace connecting renters with owners, featuring property listings, booking calendar systems, and user dashboards.",
    tags: ["TypeScript", "Supabase", "Prisma", "AWS"],
    imageStyle: "from-green-500/20 to-emerald-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-background/50 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Selected Work
            </h2>
            <p className="text-lg text-muted-foreground">
              A showcase of robust applications and platforms built to solve real-world problems with modern technology.
            </p>
          </div>
          <Button variant="outline" className="rounded-full border-white/10 text-white hover:bg-white hover:text-black">
            View All on GitHub <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="flex flex-col gap-16 md:gap-32">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
            >
              {/* Project Image Placeholder */}
              <div className="w-full lg:w-3/5 group cursor-pointer perspective">
                <div className={`aspect-[4/3] rounded-2xl glass-card overflow-hidden relative border-white/10`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.imageStyle} opacity-50 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-80`} />
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                  
                  {/* Abstract UI representation */}
                  <div className="absolute inset-8 rounded-xl bg-background/80 shadow-2xl border border-white/10 overflow-hidden flex flex-col transform transition-transform duration-700 group-hover:scale-105">
                    <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2 bg-white/5">
                      <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4 opacity-50">
                      <div className="w-1/3 h-6 bg-white/10 rounded animate-pulse"></div>
                      <div className="w-full h-32 bg-white/5 rounded-lg border border-white/5"></div>
                      <div className="flex gap-4">
                        <div className="w-1/2 h-20 bg-white/5 rounded-lg border border-white/5"></div>
                        <div className="w-1/2 h-20 bg-white/5 rounded-lg border border-white/5"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-2/5 flex flex-col">
                <p className="text-primary font-medium tracking-wider text-sm uppercase mb-4">{project.category}</p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{project.title}</h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-white/80">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-auto">
                  <Button className="rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors h-12 px-6 font-semibold">
                    <ExternalLink className="mr-2 w-4 h-4" /> Live Demo
                  </Button>
                  <Button variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5 h-12 w-12 p-0 flex items-center justify-center">
                    <Github className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
