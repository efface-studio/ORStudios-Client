export type GameStatus = 'released' | 'in-development' | 'announced';

export type Game = {
  slug: string;
  title: { ko: string; en: string };
  tagline: { ko: string; en: string };
  summary: { ko: string; en: string };
  description: { ko: string; en: string };
  status: GameStatus;
  featured?: boolean;
  heroImage: string;
  thumbnail: string;
  accentColor?: string;
  platforms: string[];
  genres: { ko: string[]; en: string[] };
  storeLinks?: { label: string; url: string }[];
  releaseDate?: string;
};

export const games: Game[] = [
  {
    slug: 'midnight-room',
    title: { ko: '미드나잇 룸', en: 'Midnight Room' },
    tagline: {
      ko: '불이 꺼진 뒤, 방은 다른 얼굴을 갖는다.',
      en: 'When the lights go out, the room wears another face.',
    },
    summary: {
      ko: '불이 꺼진 원룸을 배경으로 한 1인칭 심리 어드벤처.',
      en: 'A first-person psychological adventure set in a single dark room.',
    },
    description: {
      ko: '불이 꺼진 자취방 안에서, 매일 밤 다른 기억이 깨어난다. 플레이어는 작은 공간을 반복해서 탐험하며 그 안에 숨겨진 한 사람의 이야기를 맞춰간다. 짧은 분량, 깊은 잔향을 목표로 만들고 있는 1인칭 어드벤처입니다.',
      en: 'Every night, a different memory wakes inside the same small room. The player explores the tiny space again and again, piecing together the story of the person who lives there. A short first-person adventure built for a long aftertaste.',
    },
    status: 'in-development',
    featured: true,
    heroImage: '/images/games/midnight-room-hero.svg',
    thumbnail: '/images/games/midnight-room-thumb.svg',
    accentColor: '#E5FF3D',
    platforms: ['Steam', 'Nintendo Switch'],
    genres: {
      ko: ['어드벤처', '심리 호러'],
      en: ['Adventure', 'Psychological'],
    },
    releaseDate: '2026',
  },
  {
    slug: 'paper-tower',
    title: { ko: '페이퍼 타워', en: 'Paper Tower' },
    tagline: {
      ko: '편지 한 장으로 시작되는 도시 건설.',
      en: 'Build a city, one letter at a time.',
    },
    summary: {
      ko: '편지를 모아 종이 도시를 짓는 캐주얼 빌더.',
      en: 'A cozy city builder where letters become buildings.',
    },
    description: {
      ko: '플레이어가 주고받는 편지가 그대로 도시의 건물이 됩니다. 한 줄의 안부가 가게가 되고, 미안하다는 말이 다리가 되는, 가볍게 즐기되 오래 켜두고 싶은 빌더.',
      en: 'The letters you write and receive turn into buildings. A casual builder you keep open in the background and return to often.',
    },
    status: 'released',
    featured: true,
    heroImage: '/images/games/paper-tower-hero.svg',
    thumbnail: '/images/games/paper-tower-thumb.svg',
    accentColor: '#7AB8FF',
    platforms: ['iOS', 'Android', 'Steam'],
    genres: { ko: ['빌더', '캐주얼'], en: ['Builder', 'Casual'] },
    storeLinks: [
      { label: 'Steam', url: 'https://store.steampowered.com/' },
      { label: 'App Store', url: 'https://apps.apple.com/' },
      { label: 'Google Play', url: 'https://play.google.com/' },
    ],
    releaseDate: '2025-09-18',
  },
  {
    slug: 'untitled-third',
    title: { ko: '코드네임: 03', en: 'Codename: 03' },
    tagline: {
      ko: '아직 보여줄 수 없는 무언가.',
      en: 'Something we can’t quite show yet.',
    },
    summary: {
      ko: '세 번째 프로젝트. 조만간 공개합니다.',
      en: 'Our third project. Revealing soon.',
    },
    description: {
      ko: '아직 공개할 수 없습니다. 곧 첫 트레일러를 준비 중입니다.',
      en: 'Under wraps for now. First trailer in the works.',
    },
    status: 'announced',
    heroImage: '/images/games/codename-03-hero.svg',
    thumbnail: '/images/games/codename-03-thumb.svg',
    platforms: ['TBA'],
    genres: { ko: ['미정'], en: ['TBA'] },
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getFeaturedGames(): Game[] {
  return games.filter((g) => g.featured);
}
