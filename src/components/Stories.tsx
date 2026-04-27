'use client'
import Link from "next/link";
import { motion } from "motion/react";

const stories = [
  {
    id: "nocturnal-tokyo",
    title: "Nocturnal Tokyo",
    location: "Tokyo, Japan",
    date: "March 2026",
    coverImage: "https://images.unsplash.com/photo-1573455494060-c5595004fb6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
    excerpt: "Five nights wandering the city after midnight. Observing the spaces between rush and silence.",
  },
  {
    id: "reflections",
    title: "Reflections",
    location: "Amsterdam, Netherlands",
    date: "February 2026",
    coverImage: "https://images.unsplash.com/photo-1768733994456-61b1ef4845f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
    excerpt: "Water as mirror. The city doubled, distorted, reimagined.",
  },
  {
    id: "geometry-of-light",
    title: "Geometry of Light",
    location: "Barcelona, Spain",
    date: "March 2026",
    coverImage: "https://images.unsplash.com/photo-1774323824443-3bcad758ea4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
    excerpt: "Sunlight and shadow construct temporary architecture on the streets.",
  },
];

export function Stories() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1600px] mx-auto px-8">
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
            Stories
          </h1>
          <p className="text-muted-foreground max-w-2xl" style={{ fontSize: "14px", lineHeight: 1.8 }}>
            Curated visual essays. Each story explores a theme, a place, a moment extended in time.
          </p>
        </motion.div>

        <div className="space-y-32">
          {stories.map((story, index) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
            >
              <Link href={`/stories/${story.id}`} className="group block">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden bg-secondary ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <motion.img
                      src={story.coverImage}
                      alt={story.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>

                  <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <div className="text-muted-foreground" style={{ fontSize: "11px", letterSpacing: "1px" }}>
                      <span>{story.location}</span>
                      <span className="mx-2">·</span>
                      <span>{story.date}</span>
                    </div>
                    <h2
                      className="group-hover:opacity-70 transition-opacity duration-500"
                      style={{
                        fontFamily: "'Crimson Pro', serif",
                        fontSize: "clamp(32px, 4vw, 56px)",
                        fontWeight: 400,
                        letterSpacing: "-0.5px",
                        lineHeight: 1.2,
                      }}
                    >
                      {story.title}
                    </h2>
                    <p className="text-foreground/70 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.8, fontWeight: 300 }}>
                      {story.excerpt}
                    </p>
                    <div className="pt-4">
                      <span
                        className="inline-block border-b border-foreground/20 group-hover:border-foreground/60 transition-colors duration-500"
                        style={{ fontSize: "12px", letterSpacing: "1px" }}
                      >
                        VIEW STORY
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
