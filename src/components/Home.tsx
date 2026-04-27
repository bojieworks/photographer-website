'use client'
import Link from "next/link";
import { motion } from "motion/react";

export function Home() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1628541493018-d1ad21f1beb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Urban silhouette"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </motion.div>

      <div className="relative h-full flex flex-col items-center justify-center text-white px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
          className="text-center max-w-3xl"
        >
          <h1
            className="mb-6 tracking-tight"
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(48px, 6vw, 96px)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Alex Chen
          </h1>
          <p
            className="mb-12 opacity-90 max-w-xl mx-auto"
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              letterSpacing: "0.3px",
              fontWeight: 300,
            }}
          >
            Observing light and shadow in the quiet moments between movement.
            <br />A visual diary of urban solitude.
          </p>

          <Link href="/journal">
            <motion.button
              whileHover={{ opacity: 0.8 }}
              className="cursor-pointer select-none px-8 py-3 border border-white/40 backdrop-blur-sm hover:bg-white/10 transition-all duration-500"
              style={{
                fontSize: "12px",
                letterSpacing: "1.5px",
                fontWeight: 400,
              }}
            >
              ENTER JOURNAL
            </motion.button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="text-white/60 text-xs tracking-widest">SCROLL</div>
      </motion.div>
    </div>
  );
}
