import { moods } from "../data/moods";
import { Zap, CloudRain, BatteryWarning, BrainCircuit, Moon } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Zap,
  CloudRain,
  BatteryWarning,
  BrainCircuit,
  Moon,
};

interface MoodSelectorProps {
  selectedMoodId: string | null;
  onSelect: (id: string) => void;
}

export default function MoodSelector({ selectedMoodId, onSelect }: MoodSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 w-full max-w-4xl mx-auto px-4">
      {moods.map((mood) => {
        const Icon = iconMap[mood.iconName];
        const isSelected = selectedMoodId === mood.id;
        return (
          <motion.button
            key={mood.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(mood.id)}
            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-colors cursor-pointer ${
              isSelected
                ? "bg-white/20 border-white/40 text-white"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {Icon && <Icon size={28} strokeWidth={1.5} />}
            <span className="text-sm font-medium">{mood.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
