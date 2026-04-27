'use client'
import { motion } from "motion/react";

const prints = [
  {
    id: 1,
    title: "Tokyo Midnight No. 3",
    image: "https://images.unsplash.com/photo-1628541493018-d1ad21f1beb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
  {
    id: 2,
    title: "Waiting",
    image: "https://images.unsplash.com/photo-1771260967290-67dadb0aec6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
  {
    id: 3,
    title: "Geometry of Shadow",
    image: "https://images.unsplash.com/photo-1760459477056-aca9a088cda8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
  {
    id: 4,
    title: "Reflection Study No. 12",
    image: "https://images.unsplash.com/photo-1699786677248-b123a0167cce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
  {
    id: 5,
    title: "Through the Arch",
    image: "https://images.unsplash.com/photo-1770217067769-c1f9b331cc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
  {
    id: 6,
    title: "Morning Light, NYC",
    image: "https://images.unsplash.com/photo-1762421015716-50307baa1916?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    edition: "Edition of 25",
    price: "€480",
  },
];

export function Prints() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1600px] mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              letterSpacing: "-0.5px",
            }}
          >
            Fine Art Prints
          </h1>
          <p className="text-muted-foreground max-w-2xl mb-8" style={{ fontSize: "14px", lineHeight: 1.8 }}>
            Limited edition archival prints. Each photograph is printed on museum-grade fine art paper, signed and numbered. Ships worldwide.
          </p>
          <div className="text-foreground/70" style={{ fontSize: "13px", lineHeight: 1.8 }}>
            <p>Available in 16×24" and 24×36" formats</p>
            <p>Printed on Hahnemühle Photo Rag 308gsm</p>
            <p>Includes certificate of authenticity</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {prints.map((print, index) => (
            <motion.article
              key={print.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-secondary">
                <motion.img
                  src={print.image}
                  alt={print.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <div className="space-y-2">
                <h3
                  className="text-foreground"
                  style={{
                    fontFamily: "'Crimson Pro', serif",
                    fontSize: "18px",
                    fontWeight: 400,
                  }}
                >
                  {print.title}
                </h3>
                <div className="flex justify-between items-center text-muted-foreground" style={{ fontSize: "12px", letterSpacing: "0.5px" }}>
                  <span>{print.edition}</span>
                  <span>{print.price}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-24 pt-12 border-t border-border text-center"
        >
          <p className="text-muted-foreground mb-6" style={{ fontSize: "13px", lineHeight: 1.8 }}>
            For print inquiries, custom sizes, or institutional purchases
          </p>
          <a
            href="mailto:prints@alexchen.photo"
            className="inline-block border-b border-foreground/20 hover:border-foreground/60 transition-colors duration-500 text-foreground"
            style={{ fontSize: "13px", letterSpacing: "0.5px" }}
          >
            prints@alexchen.photo
          </a>
        </motion.div>
      </div>
    </div>
  );
}
