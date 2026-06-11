import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, MapPin, ShoppingCart, MessageSquare, Calendar as CalendarIcon, ShieldAlert, LayoutGrid, Users, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Women Safety Platform",
    category: "Web App & Real-time Systems",
    description: "A critical safety platform featuring emergency alerts, trusted guardian notifications, and real-time location sharing to ensure user security.",
    keyOutcome: "Real-time alerts with sub-2s response time",
    tags: ["React", "Node.js", "WebSockets", "Geolocation"],
    imageStyle: "from-purple-500/30 to-pink-600/30",
    icon: ShieldAlert,
    mockElements: [MapPin, MessageSquare, ShieldAlert]
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack Application",
    description: "A robust e-commerce solution with secure authentication, payment gateway integration, and comprehensive order management dashboard.",
    keyOutcome: "Full checkout-to-delivery pipeline with 99.9% uptime",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    imageStyle: "from-blue-500/30 to-cyan-600/30",
    icon: ShoppingCart,
    mockElements: [LayoutGrid, ShoppingCart, CheckSquare]
  },
  {
    title: "Social Media Platform",
    category: "Interactive Platform",
    description: "Feature-rich social networking application supporting real-time posts, live chat functionality, and complex user interaction models.",
    keyOutcome: "Live messaging across thousands of concurrent users",
    tags: ["React", "Firebase", "Redux", "Framer Motion"],
    imageStyle: "from-orange-500/30 to-rose-600/30",
    icon: Users,
    mockElements: [Users, MessageSquare, LayoutGrid]
  },
  {
    title: "Rental Marketplace",
    category: "Two-Sided Marketplace",
    description: "A dynamic marketplace connecting renters with owners, featuring property listings, booking calendar systems, and user dashboards.",
    keyOutcome: "End-to-end booking with calendar conflict detection",
    tags: ["TypeScript", "Supabase", "Prisma", "AWS"],
    imageStyle: "from-emerald-500/30 to-teal-600/30",
    icon: CalendarIcon,
    mockElements: [CalendarIcon, MapPin, CheckSquare]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-background/50 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-6 h-px bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Featured Work</span>
              <div className="w-6 h-px bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Selected Work
            </h2>
            <p className="text-lg text-muted-foreground">
              A showcase of robust applications and platforms built to solve real-world problems with modern technology.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full border-white/10 text-white hover:bg-white hover:text-black">
            <a href="https://github.com/stalinsolanki" target="_blank" rel="noopener noreferrer">
              View All on GitHub <ArrowUpRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>

        <div className="flex flex-col gap-16 md:gap-32">
          {projects.map((project, idx) => {
            const ProjectIcon = project.icon;
            const [MockEl0, MockEl1, MockEl2] = project.mockElements;
            return (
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
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.imageStyle} opacity-40 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-70`} />
                  <div className="absolute inset-0 noise-overlay" />
                  
                  {/* Abstract UI representation */}
                  <div className="absolute inset-8 rounded-xl bg-background/80 shadow-2xl border border-white/10 overflow-hidden flex flex-col transform transition-transform duration-700 group-hover:scale-105">
                    <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 bg-white/5">
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                      <div className="ml-auto w-1/3 h-2 rounded bg-white/10" />
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                        <ProjectIcon className="w-48 h-48" />
                      </div>
                      
                      <div className="flex justify-between items-center opacity-70">
                        <div className="w-1/3 h-6 bg-white/10 rounded animate-pulse"></div>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                          <MockEl0 className="w-4 h-4 text-white/50" />
                        </div>
                      </div>
                      
                      <div className="w-full h-32 bg-white/5 rounded-lg border border-white/5 flex items-center justify-center">
                        <MockEl1 className="w-8 h-8 text-white/20" />
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="w-1/2 h-20 bg-white/5 rounded-lg border border-white/5 flex items-center justify-center">
                          <MockEl2 className="w-6 h-6 text-white/20" />
                        </div>
                        <div className="w-1/2 h-20 bg-white/5 rounded-lg border border-white/5 flex flex-col justify-center gap-2 px-4">
                          <div className="w-2/3 h-2 bg-white/10 rounded" />
                          <div className="w-1/2 h-2 bg-white/5 rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-2/5 flex flex-col">
                <p className="text-primary font-medium tracking-wider text-sm uppercase mb-4">{project.category}</p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{project.title}</h3>
                <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <p className="text-primary font-bold mb-8">
                  {project.keyOutcome}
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
                  <Button asChild variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5 h-12 w-12 p-0 flex items-center justify-center">
                    <a href="https://github.com/stalinsolanki" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
