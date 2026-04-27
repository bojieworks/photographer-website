'use client'
import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[900px] mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
          <h1
            className="mb-12"
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(40px, 5vw, 64px)",
              fontWeight: 300,
              letterSpacing: "-0.5px",
            }}
          >
            Get in Touch
          </h1>

          <p className="text-foreground/70 mb-20 max-w-xl mx-auto" style={{ fontSize: "15px", lineHeight: 2, fontWeight: 300 }}>
            I'm available for select editorial commissions, gallery exhibitions, and collaborative projects that align with my visual approach. Print inquiries
            always welcome.
          </p>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center justify-center gap-4 text-foreground hover:opacity-60 transition-opacity duration-300"
            >
              <Mail size={20} />
              <a href="mailto:hello@alexchen.photo" style={{ fontSize: "16px", letterSpacing: "0.3px" }}>
                hello@alexchen.photo
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center justify-center gap-4 text-foreground hover:opacity-60 transition-opacity duration-300"
            >
              <FaInstagram size={20} />
              <a href="https://instagram.com/alexchen.photo" target="_blank" rel="noopener noreferrer" style={{ fontSize: "16px", letterSpacing: "0.3px" }}>
                @alexchen.photo
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-24 pt-12 border-t border-border text-muted-foreground"
            style={{ fontSize: "12px", lineHeight: 2 }}
          >
            <p>Currently based between Tokyo and Berlin</p>
            <p className="mt-2">Available for projects worldwide</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
