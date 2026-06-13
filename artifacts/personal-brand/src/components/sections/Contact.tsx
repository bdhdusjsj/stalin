import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Linkedin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

// ─── Replace with your Formspree form ID from https://formspree.io ───────────
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xojzkpdl";
// ─────────────────────────────────────────────────────────────────────────────

const projectTypes = [
  "Website Development",
  "Technology Consulting",
  "Business Automation",
  "AI Solutions / Chatbot",
  "SaaS Platform",
  "Custom Software Development",
  "Other",
];

const budgetRanges = [
  "Under $100",
  "$100 – $200",
  "$200 – $500",
  "$500 – $1,000",
  "$1,000 – $2,000",
  "$2,000 – $5,000",
  "$5,000+",
  "Let's discuss",
];

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  company: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(20, "Message must be at least 20 characters"),
  _gotcha: z.string().max(0).optional(),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 focus-visible:ring-primary/50 focus-visible:border-primary/50 rounded-xl";
const textareaClass =
  "bg-white/5 border-white/10 text-white placeholder:text-white/30 min-h-[140px] resize-none focus-visible:ring-primary/50 focus-visible:border-primary/50 rounded-xl";
const labelClass = "text-sm font-medium text-white/60";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      budget: "",
      message: "",
      _gotcha: "",
    },
  });

  async function onSubmit(data: FormData) {
    setStatus("loading");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="py-32 relative bg-background border-t border-white/5 overflow-hidden dot-grid"
    >
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-6 h-px bg-primary" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Get In Touch
              </span>
              <div className="w-6 h-px bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Let's Build Something <br />
              <span className="text-gradient">Exceptional.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md leading-relaxed">
              Available for freelance projects, technical consulting, and
              product builds. First consultation is always free.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:stalinsolanki31@gmail.com"
                data-testid="link-email"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <Mail
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    Email
                  </div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    stalinsolanki31@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/stalin-solanki-8214a228a"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <Linkedin
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    LinkedIn
                  </div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    Connect on LinkedIn
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/919173140760?text=Hi%20Stalin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all">
                  <MessageCircle
                    className="text-white group-hover:text-primary transition-colors"
                    size={20}
                  />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    WhatsApp
                  </div>
                  <div className="text-white font-medium group-hover:text-primary transition-colors">
                    +91 91731 40760
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="glass-card p-8 md:p-10 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-1">
                Send an Inquiry
              </h3>
              <p className="text-sm text-muted-foreground mb-8">
                I respond within 24 hours.
              </p>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 gap-6 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">
                        Message Received
                      </h4>
                      <p className="text-muted-foreground max-w-xs">
                        Thank you for reaching out. I'll review your inquiry and
                        get back to you within 24 hours.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      className="rounded-full border-white/10 text-white hover:bg-white/5"
                      onClick={() => setStatus("idle")}
                    >
                      Send Another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="flex flex-col gap-5"
                        noValidate
                      >
                        {/* Honeypot — hidden from humans, catches bots */}
                        <input
                          type="text"
                          {...form.register("_gotcha")}
                          style={{ display: "none" }}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Full Name *
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="John Smith"
                                    className={inputClass}
                                    {...field}
                                    data-testid="input-name"
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Email Address *
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="john@company.com"
                                    className={inputClass}
                                    {...field}
                                    data-testid="input-email"
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Phone Number *
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    type="tel"
                                    placeholder="+1 234 567 8900"
                                    className={inputClass}
                                    {...field}
                                    data-testid="input-phone"
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Company{" "}
                                  <span className="text-white/30">
                                    (optional)
                                  </span>
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Acme Corp"
                                    className={inputClass}
                                    {...field}
                                    data-testid="input-company"
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="projectType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Project Type *
                                </FormLabel>
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      className={`${inputClass} w-full`}
                                      data-testid="select-project-type"
                                    >
                                      <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-background border-white/10">
                                    {projectTypes.map((t) => (
                                      <SelectItem
                                        key={t}
                                        value={t}
                                        className="text-white focus:bg-primary/20 focus:text-white"
                                      >
                                        {t}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="budget"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClass}>
                                  Budget Range *
                                </FormLabel>
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      className={`${inputClass} w-full`}
                                      data-testid="select-budget"
                                    >
                                      <SelectValue placeholder="Select range" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-background border-white/10">
                                    {budgetRanges.map((b) => (
                                      <SelectItem
                                        key={b}
                                        value={b}
                                        className="text-white focus:bg-primary/20 focus:text-white"
                                      >
                                        {b}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage className="text-red-400 text-xs" />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>
                                Project Details *
                              </FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Describe your project, goals, timeline, and any specific requirements..."
                                  className={textareaClass}
                                  {...field}
                                  data-testid="textarea-message"
                                />
                              </FormControl>
                              <FormMessage className="text-red-400 text-xs" />
                            </FormItem>
                          )}
                        />

                        {status === "error" && (
                          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            Something went wrong. Please try again or email me
                            directly.
                          </div>
                        )}

                        <Button
                          type="submit"
                          size="lg"
                          disabled={status === "loading"}
                          data-testid="button-submit"
                          className="w-full h-14 bg-white text-black hover:bg-primary hover:text-white font-bold text-base transition-all rounded-xl disabled:opacity-60"
                        >
                          {status === "loading" ? (
                            <span className="flex items-center gap-2">
                              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                              Sending...
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              Send Inquiry <Send className="w-4 h-4" />
                            </span>
                          )}
                        </Button>

                        <p className="text-center text-xs text-muted-foreground">
                          Protected by spam filtering. Your data is never
                          shared.
                        </p>
                      </form>
                    </Form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
