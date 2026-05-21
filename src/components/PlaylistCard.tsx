import { motion } from "framer-motion";
import type { PlaylistMeta } from "../types/mood";
import GlassCard from "./GlassCard";

interface PlaylistCardProps {
  playlist: PlaylistMeta;
  onPlay: () => void;
}

export default function PlaylistCard({ playlist, onPlay }: PlaylistCardProps) {
  return (
    <GlassCard className="overflow-hidden cursor-pointer group" onClick={onPlay}>
      <div className="relative aspect-square overflow-hidden">
        <motion.img
          src={playlist.coverImage}
          alt={playlist.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.7 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-1">
            {playlist.title}
          </h3>
          <p className="text-sm text-white/70 mb-2">{playlist.artist}</p>
          <p className="text-xs text-white/50 line-clamp-2">
            {playlist.description}
          </p>
        </div>
      </div>
    </GlassCard>
  );
}
