export interface Quote {
  text: string;
  author: string;
}

export interface PlaylistMeta {
  title: string;
  description: string;
  artist: string;
  coverImage: string;
  youtubeUrl: string;
}

export interface MoodData {
  id: string;
  label: string;
  englishLabel: string;
  iconName: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  quotes: Quote[];
  playlist: PlaylistMeta;
}
