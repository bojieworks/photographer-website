'use client'
import { motion } from "motion/react";

export function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:sticky lg:top-32">
            <div className="aspect-[3/4] bg-secondary overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1759829381324-f3d2b5ed7f6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Photographer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-12">
            <div>
              <h1
                className="mb-8"
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: "clamp(40px, 5vw, 64px)",
                  fontWeight: 300,
                  letterSpacing: "-0.5px",
                  lineHeight: 1.2,
                }}
              >
                About
              </h1>

              <div className="space-y-6 text-foreground/80 max-w-xl" style={{ fontSize: "15px", lineHeight: 2, fontWeight: 300 }}>
                <p>
                  I photograph the quiet moments in cities—the spaces between rush and stillness, the way light carves temporary architecture from shadow, the
                  solitude found in crowds.
                </p>

                <p>
                  Street photography, for me, is less about decisive moments and more about sustained observation. I'm drawn to ambiguity, to images that ask
                  questions rather than provide answers. The city is my subject, but mood and atmosphere are what I'm really chasing.
                </p>

                <p>
                  Born in San Francisco, currently based between Tokyo and Berlin. My work has been exhibited at The Photographers' Gallery (London), Foam
                  (Amsterdam), and various independent spaces. I shoot on both film and digital, depending on what the light asks for.
                </p>

                <p className="pt-6 text-muted-foreground" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                  This is not a commercial photography business. I occasionally accept commissions for editorial projects that align with my visual language.
                  Inquiries welcome.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="mb-4 text-muted-foreground" style={{ fontSize: "11px", letterSpacing: "1px" }}>
                SELECT EXHIBITIONS
              </h3>
              <div className="space-y-3 text-foreground/70" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                <div className="flex justify-between">
                  <span>Nocturnal Studies</span>
                  <span className="text-muted-foreground">The Photographers' Gallery, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span>Urban Observations</span>
                  <span className="text-muted-foreground">Foam Amsterdam, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span>Light & Solitude</span>
                  <span className="text-muted-foreground">Independent Space, Tokyo, 2024</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="mb-4 text-muted-foreground" style={{ fontSize: "11px", letterSpacing: "1px" }}>
                PUBLICATIONS
              </h3>
              <div className="space-y-3 text-foreground/70" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                <div className="flex justify-between">
                  <span>Kinfolk Magazine</span>
                  <span className="text-muted-foreground">Issue 47, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span>Cereal Magazine</span>
                  <span className="text-muted-foreground">Volume 22, 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
