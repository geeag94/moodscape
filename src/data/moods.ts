import type { MoodData } from "../types/mood";

export const moods: MoodData[] = [
  {
    id: "energetic",
    label: "신남 / 열정",
    englishLabel: "Energetic",
    iconName: "Zap",
    gradientFrom: "from-orange-900",
    gradientVia: "via-amber-900",
    gradientTo: "to-stone-900",
    quotes: [
      { text: "인간은 무엇보다도 격투되어야 할 가치이다.", author: "프리드리히 니체" },
      { text: "만물은 흐른다. 변화만이 영원하다.", author: "헤라클레이토스" },
      { text: "삶은 앞으로 나아가는 것이 아니라, 스스로를 넘어서는 것이다.", author: "퇴르마비 키르케고르" },
      { text: "우리는 행동을 통해 배우고, 행동을 통해 성장한다.", author: "아리스토텔레스" },
      { text: "용기란 두려움을 극복하는 것이 아니라, 두려움 속에서도 행동하는 것이다.", author: "이마누엘 칸트" },
    ],
    playlist: {
      title: "Inferno Drive",
      description: "몸속의 불꽃을 다시 지펴, 세상을 향해 질주할 에너지를 선사합니다.",
      artist: "Various Artists",
      coverImage:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop",
      youtubeUrl:
        "https://www.youtube.com/results?search_query=energetic+workout+motivation+music+playlist",
    },
  },
  {
    id: "melancholy",
    label: "우울 / 슬픔",
    englishLabel: "Melancholy",
    iconName: "CloudRain",
    gradientFrom: "from-blue-950",
    gradientVia: "via-indigo-950",
    gradientTo: "to-purple-950",
    quotes: [
      { text: "가을에는 우리 모두 철학자가 된다.", author: "알베르 카뮈" },
      { text: "불행의 깊이 들어가면 그 속에서 행복의 원천을 발견한다.", author: "헤르만 헤세" },
      { text: "나무가 사랑스럽게 되려면 그림자가 있어야 한다.", author: "프리드리히 니체" },
      { text: "인간의 모든 불행은 방에 조용히 앉아 있을 줄 모르는 데서 온다.", author: "블레즈 파스칼" },
      { text: "행복은 본질적으로 부정적이다. 그것은 고통의 결여이며, 소망의 충족이다.", author: "아르투어 쇼펜하우어" },
    ],
    playlist: {
      title: "Blue Velvet",
      description: "눈물의 무게만큼 깊어지는 밤, 당신의 슬픔을 온전히 안아줍니다.",
      artist: "Various Artists",
      coverImage:
        "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800&auto=format&fit=crop",
      youtubeUrl:
        "https://www.youtube.com/results?search_query=melancholy+sad+emotional+music+playlist",
    },
  },
  {
    id: "burnout",
    label: "지침 / 무기력",
    englishLabel: "Burnout",
    iconName: "BatteryWarning",
    gradientFrom: "from-emerald-950",
    gradientVia: "via-teal-950",
    gradientTo: "to-gray-900",
    quotes: [
      { text: "오직 쉼을 알 때 비로소 움직일 수 있다.", author: "라오쯔" },
      { text: "휴식도 노동이 아니면 쉴 수 없다.", author: "루키우스 안나이우스 세네카" },
      { text: "나는 오늘의 나를 사랑하기 위해, 어제의 나를 용서한다.", author: "프리드리히 니체" },
      { text: "당신이 통제할 수 있는 것과 없는 것을 구분하는 데서 지혜가 시작된다.", author: "에픽테토스" },
      { text: "새는 길 잃은 게 아니다. 다만, 하늘을 쉬는 것이다.", author: "헤르만 헤세" },
    ],
    playlist: {
      title: "Deep Rest",
      description: "아무것도 하지 않아도 괜찮은 시간, 지친 마음에 따뜻한 위로를 전합니다.",
      artist: "Various Artists",
      coverImage:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      youtubeUrl:
        "https://www.youtube.com/results?search_query=relaxing+healing+rest+music+playlist",
    },
  },
  {
    id: "anxious",
    label: "불안 / 복잡",
    englishLabel: "Anxious",
    iconName: "BrainCircuit",
    gradientFrom: "from-teal-950",
    gradientVia: "via-cyan-950",
    gradientTo: "to-slate-900",
    quotes: [
      { text: "죽음은 우리에게 아무것도 아니다. 우리가 존재하는 한 죽음은 없고, 죽음이 있는 곳에는 우리가 없다.", author: "에피쿠로스" },
      { text: "불안은 미래를 빌려서 현재를 파괴하는 것이다.", author: "아우구스티누스 (일반적으로 인용되는 형태)" },
      { text: "인간의 불행은 한 장소를 떠나지 못하는 데서 온다.", author: "블레즈 파스칼" },
      { text: "내 마음이 안식을 찾을 때까지 당신 안에서 불안할 것입니다.", author: "아우구스티누스" },
      { text: "갈대는 바람에 굴복하지만, 바람이 지나가면 다시 일어선다.", author: "헤라클레이토스" },
    ],
    playlist: {
      title: "Quiet Mind",
      description: "생각의 소음을 걷어내고, 마음의 고요를 되찾는 여정을 시작합니다.",
      artist: "Various Artists",
      coverImage:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop",
      youtubeUrl:
        "https://www.youtube.com/results?search_query=calm+anxiety+relief+meditation+music+playlist",
    },
  },
  {
    id: "solitude",
    label: "공허 / 고독",
    englishLabel: "Solitude",
    iconName: "Moon",
    gradientFrom: "from-slate-900",
    gradientVia: "via-gray-900",
    gradientTo: "to-blue-950",
    quotes: [
      { text: "두려움 없는 고독은 지혜의 시작이다.", author: "이마누엘 칸트" },
      { text: "인간의 모든 문제는 사람이 방에 조용히 앉아 있지 못하는 데서 온다.", author: "블레즈 파스칼" },
      { text: "사람은 혼자 있을 때, 비로소 자신의 본성을 만난다.", author: "랄프 왈도 에머슨" },
      { text: "진정한 고독은 황무지에 있는 것이 아니라, 군중 속에서 느끼는 것이다.", author: "알베르 카뮈" },
      { text: "나는 혼자 있는 시간이 길수록, 나 자신이 더 풍부해진다고 느낀다.", author: "프리드리히 니체" },
    ],
    playlist: {
      title: "Lunar Surface",
      description: "세상과의 거리를 두고, 오직 나와 마주하는 깊은 밤의 시간.",
      artist: "Various Artists",
      coverImage:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
      youtubeUrl:
        "https://www.youtube.com/results?search_query=solitude+deep+focus+study+music+playlist",
    },
  },
];
