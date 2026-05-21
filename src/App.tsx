import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { moods } from "./data/moods";
import GradientBackground from "./components/GradientBackground";
import MoodSelector from "./components/MoodSelector";
import QuoteDisplay from "./components/QuoteDisplay";
import PlaylistCard from "./components/PlaylistCard";
import ActionButton from "./components/ActionButton";

function App() {
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(null);

  const selectedMood = moods.find((m) => m.id === selectedMoodId);

  const handlePlay = () => {
    if (selectedMood) {
      window.open(selectedMood.playlist.youtubeUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative min-h-svh text-white overflow-hidden">
      <GradientBackground moodId={selectedMoodId} />

      <div className="relative z-10 flex flex-col items-center gap-8 py-12 md:py-20 px-4 max-w-6xl mx-auto">
        <header className="text-center space-y-2">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            Moodscape
          </h1>
          <p className="text-white/60 text-base md:text-lg">
            지금 당신의 기분을 선택해주세요
          </p>
        </header>

        <MoodSelector
          selectedMoodId={selectedMoodId}
          onSelect={setSelectedMoodId}
        />

        <AnimatePresence mode="wait">
          {selectedMood && (
            <motion.div
              key={selectedMood.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4"
            >
              <QuoteDisplay quotes={selectedMood.quotes} />
              <PlaylistCard playlist={selectedMood.playlist} onPlay={handlePlay} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedMood && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-full max-w-md mt-2"
            >
              <ActionButton onClick={handlePlay} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
