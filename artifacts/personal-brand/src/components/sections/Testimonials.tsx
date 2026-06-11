import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Stalin's ability to grasp complex business requirements and translate them into a flawless technical architecture is unmatched. He delivered our platform ahead of schedule.",
    author: "Arjun M.",
    role: "CEO",
    company: "TechVentures"
  },
  {
    quote: "Working with Stalin transformed our operational efficiency. The custom AI integration he built for our workflows saves our team dozens of hours every single week.",
    author: "Priya S.",
    role: "Operations Director",
    company: "ScaleOps"
  },
  {
    quote: "A true engineering partner. Stalin doesn't just take orders; he pushes back, suggests better alternatives, and ultimately delivers a significantly superior end product.",
    author: "David L.",
    role: "Founder",
    company: "Launchpad AI"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 relative bg-background/50 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Client Feedback</span>
            <div className="w-6 h-px bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Client Success
          </h2>
          <p className="text-lg text-muted-foreground">
            Partnering with ambitious founders and teams to build industry-leading products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl border border-white/10 relative flex flex-col"
            >
              <Quote className="text-primary/20 w-12 h-12 absolute top-6 right-6" />
              
              <div className="mb-8 relative z-10 flex-1">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 font-bold">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.author}</h4>
                  <p className="text-sm text-primary">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
