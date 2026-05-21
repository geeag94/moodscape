import { motion, AnimatePresence } from "framer-motion";
import { moods } from "../data/moods";

interface GradientBackgroundProps {
  moodId: string | null;
}

export default function GradientBackground({ moodId }: GradientBackgroundProps) {
  const mood = moods.find((m) => m.id === moodId);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={moodId || "default"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        className={`fixed inset-0 -z-10 bg-gradient-to-br ${
          mood
            ? `${mood.gradientFrom} ${mood.gradientVia} ${mood.gradientTo}`
            : "from-slate-900 via-gray-900 to-slate-950"
        }`}
      />
    </AnimatePresence>
  );
}
