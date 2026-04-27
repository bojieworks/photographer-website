'use client'
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import {useParams} from "next/navigation";

const storyData: Record<string, any> = {
  "nocturnal-tokyo": {
    title: "Nocturnal Tokyo",
    location: "Tokyo, Japan",
    date: "March 2026",
    text: "The city transforms after midnight. The rush dissolves into something quieter, more introspective. I spent five nights walking without destination, observing the spaces between movement and stillness. These photographs are less about Tokyo itself and more about the feeling of being awake when the world sleeps.",
    images: [
      "https://images.unsplash.com/photo-1573455494060-c5595004fb6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
      "https://images.unsplash.com/photo-1628541493018-d1ad21f1beb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1738339053450-b710a5b82513?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
  },
  reflections: {
    title: "Reflections",
    location: "Amsterdam, Netherlands",
    date: "February 2026",
    text: "Amsterdam's canals create a parallel reality. Every building, every light, every passerby exists twice. I became fascinated by this doubling—how water distorts and reimagines the city. Reality becomes suggestion. Form becomes abstraction.",
    images: [
      "https://images.unsplash.com/photo-1768733994456-61b1ef4845f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
      "https://images.unsplash.com/photo-1699786677248-b123a0167cce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1773303221310-a491631e0d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
  },
  "geometry-of-light": {
    title: "Geometry of Light",
    location: "Barcelona, Spain",
    date: "March 2026",
    text: "In Barcelona, light and shadow create temporary architecture. Sharp angles slice across pavement. Silhouettes walk through constructed frames of brightness and dark. The city becomes a stage for geometric compositions that exist for moments, then dissolve.",
    images: [
      "https://images.unsplash.com/photo-1774323824443-3bcad758ea4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
      "https://images.unsplash.com/photo-1760459477056-aca9a088cda8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1762056182030-b34214651afa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
  },
};

interface Props {
    id:string
}

export function StoryDetail({id:id1}:Props) {
    const params = useParams();
    const id = params.id as string;
  const story = id ? storyData[id] : null;

  if (!story) {
    return (
      <div className="min-h-screen pt-32 px-8">
        <p>Story not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <Link href="/stories" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12" style={{ fontSize: "12px", letterSpacing: "0.5px" }}>
          <ArrowLeft size={14} />
          Back to Stories
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="text-muted-foreground mb-4" style={{ fontSize: "11px", letterSpacing: "1px" }}>
            <span>{story.location}</span>
            <span className="mx-2">·</span>
            <span>{story.date}</span>
          </div>

          <h1
            className="mb-12"
            style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              letterSpacing: "-0.5px",
              lineHeight: 1.1,
            }}
          >
            {story.title}
          </h1>

          <div className="prose max-w-2xl mb-20">
            <p className="text-foreground/80" style={{ fontSize: "16px", lineHeight: 2, fontWeight: 300 }}>
              {story.text}
            </p>
          </div>

          <div className="space-y-16">
            {story.images.map((image: string, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="w-full"
              >
                <img src={image} alt={`${story.title} - ${index + 1}`} className="w-full h-auto" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
