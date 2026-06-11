import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  {
    title: "Architecting Scalable LLM Applications: A Production Guide",
    excerpt: "Learn how to move beyond basic API calls and build resilient AI systems that handle rate limits, context windows, and hallucination mitigation in production environments.",
    category: "AI Engineering",
    date: "Mar 18, 2025",
    readTime: "8 min read",
    color: "from-violet-500/30 to-purple-500/10"
  },
  {
    title: "Why Modern Startups Are Choosing Supabase Over Firebase",
    excerpt: "An in-depth technical analysis comparing the architecture, pricing, and developer experience of PostgreSQL-backed Supabase versus traditional NoSQL Firebase.",
    category: "Architecture",
    date: "Feb 04, 2025",
    readTime: "6 min read",
    color: "from-blue-500/30 to-cyan-500/10"
  },
  {
    title: "The Silent Cost of Technical Debt in Early-Stage SaaS",
    excerpt: "How rushing MVP development creates structural problems that stifle growth, and practical strategies to balance speed-to-market with code quality.",
    category: "Software Engineering",
    date: "Jan 20, 2025",
    readTime: "5 min read",
    color: "from-emerald-500/30 to-teal-500/10"
  }
];

export function Blog() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-6 h-px bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Latest Thinking</span>
              <div className="w-6 h-px bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Engineering Insights
            </h2>
            <p className="text-lg text-muted-foreground">
              Technical articles, architectural breakdowns, and thoughts on the evolving landscape of software and AI.
            </p>
          </div>
          <Button variant="ghost" className="text-white hover:text-primary hover:bg-transparent">
            View All Articles <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="h-48 w-full rounded-2xl bg-white/5 border border-white/10 mb-6 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-tr ${post.color} transition-colors duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-4 text-xs font-medium text-muted-foreground">
                <span className="text-primary">{post.category}</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-snug">
                {post.title}
              </h3>
              
              <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0">
                Read Article <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
