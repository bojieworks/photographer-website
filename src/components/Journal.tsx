'use client'
import { motion } from "motion/react";
import { useState } from "react";

const entries = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1771412379179-33f887ac25c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "March 15, 2026",
    city: "Tokyo",
    note: "Late afternoon sun casting long shadows across Shibuya crossing",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1771260967290-67dadb0aec6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "March 12, 2026",
    city: "Prague",
    note: "Waiting for the tram, alone with thoughts",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1760459477056-aca9a088cda8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "March 8, 2026",
    city: "Barcelona",
    note: "Geometric shadows creating a temporary architecture of light",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1765300012874-efb8116ce843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "February 28, 2026",
    city: "Seoul",
    note: "Rain-soaked streets reflecting neon and solitude",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1770217067769-c1f9b331cc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "February 22, 2026",
    city: "Lisbon",
    note: "Through the archway, a figure disappears into shadow",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1762421015716-50307baa1916?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "February 18, 2026",
    city: "New York",
    note: "Morning light cutting through the urban canyon",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1699786677248-b123a0167cce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "February 10, 2026",
    city: "Amsterdam",
    note: "Canal reflections dissolving reality into abstraction",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1762133765855-b571dd1fbd09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    date: "February 5, 2026",
    city: "Berlin",
    note: "Minimalist tunnel, two strangers passing",
  },
];

export function Journal() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              letterSpacing: "-0.5px",
            }}
          >
            Journal
          </h1>
          <p className="text-muted-foreground max-w-2xl" style={{ fontSize: "14px", lineHeight: 1.8 }}>
            An ongoing archive of observed moments. Light, shadow, and the poetry of everyday urban life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
          {entries.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
              onMouseEnter={() => setHoveredId(entry.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-secondary">
                <motion.img
                  src={entry.image}
                  alt={entry.note}
                  className="w-full h-full object-cover"
                  animate={{ scale: hoveredId === entry.id ? 1.03 : 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-muted-foreground" style={{ fontSize: "11px", letterSpacing: "1px" }}>
                  <span>{entry.date}</span>
                  <span>·</span>
                  <span>{entry.city}</span>
                </div>
                <p className="text-foreground/80" style={{ fontSize: "14px", lineHeight: 1.6, fontWeight: 300 }}>
                  {entry.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
