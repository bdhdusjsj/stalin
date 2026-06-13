import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Calendar, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

// ─── Replace with your Calendly link ──────────────────────────────────────────
const CALENDLY_URL = "https://calendly.com/stalinsolanki31/30min";
// ─────────────────────────────────────────────────────────────────────────────

const WHATSAPP_URL =
  "https://wa.me/919173140760?text=Hi%20Stalin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";

export function FloatingButtons() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Expandable actions */}
      <AnimatePresence>
        {expanded && (
          <>
            {/* Calendly */}
            <motion.a
              key="calendly"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-calendly"
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="flex items-center gap-3 pl-4 pr-5 h-12 rounded-full bg-background border border-white/10 text-white text-sm font-medium shadow-lg hover:bg-primary/10 hover:border-primary/40 transition-all backdrop-blur-xl group"
            >
              <Calendar className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              Book a Call
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              key="whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-whatsapp-float"
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 pl-4 pr-5 h-12 rounded-full bg-background border border-white/10 text-white text-sm font-medium shadow-lg hover:bg-green-500/10 hover:border-green-500/40 transition-all backdrop-blur-xl group"
            >
              <SiWhatsapp className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform" />
              WhatsApp
            </motion.a>
          </>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        data-testid="button-floating-toggle"
        onClick={() => setExpanded((v) => !v)}
        whileTap={{ scale: 0.92 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          expanded
            ? "bg-white/10 border border-white/20 text-white backdrop-blur-xl"
            : "bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]"
        }`}
        aria-label="Contact options"
      >
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5" />
            </motion.span>
          ) : (
            <motion.span
              key="wa"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <SiWhatsapp className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
