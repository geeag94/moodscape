import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Quote } from "../types/mood";
import GlassCard from "./GlassCard";

interface QuoteDisplayProps {
  quotes: Quote[];
}

export default function QuoteDisplay({ quotes }: QuoteDisplayProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * quotes.length));
  }, [quotes]);

  const quote = quotes[index];

  return (
    <GlassCard className="p-8 md:p-12 flex flex-col items-center justify-center text-center min-h-[280px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={quote.text}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <p className="text-xl md:text-2xl font-light text-white/90 leading-relaxed tracking-wide">
            &ldquo;{quote.text}&rdquo;
          </p>
          <p className="text-sm md:text-base text-white/50 font-medium">
            &mdash; {quote.author}
          </p>
        </motion.div>
      </AnimatePresence>
    </GlassCard>
  );
}
