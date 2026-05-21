import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ActionButtonProps {
  onClick: () => void;
  label?: string;
}

export default function ActionButton({ onClick, label = "청음하기" }: ActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex items-center justify-center gap-2 w-full py-4 px-8 bg-white/15 hover:bg-white/25 border border-white/30 rounded-2xl text-white font-medium text-lg transition-colors backdrop-blur-md cursor-pointer"
    >
      <span>{label}</span>
      <ExternalLink size={20} />
    </motion.button>
  );
}
