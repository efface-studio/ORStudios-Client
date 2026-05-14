export type NewsCategory = 'announcement' | 'devlog' | 'press';

export type NewsItem = {
  slug: string;
  date: string;
  category: NewsCategory;
  title: { ko: string; en: string };
  excerpt: { ko: string; en: string };
  body: { ko: string; en: string };
  cover?: string;
};

export const news: NewsItem[] = [
  {
    slug: 'studio-launched',
    date: '2025-11-04',
    category: 'announcement',
    title: {
      ko: '원룸스튜디오를 시작합니다',
      en: 'Introducing One Room Studio',
    },
    excerpt: {
      ko: '작은 팀, 또렷한 취향. 우리가 무엇을 만들고 싶어 하는지에 대한 이야기입니다.',
      en: 'A small team with clear taste — and a note on what we want to make.',
    },
    body: {
      ko: '원룸스튜디오는 2025년 가을, 서울의 작은 작업실에서 시작했습니다. 우리는 큰 규모보다 또렷한 취향을, 분량보다 잔향을 만드는 게임을 짓고 싶습니다. 첫 작품 «미드나잇 룸»을 비롯해, 앞으로의 계획을 차차 공유해 가겠습니다.',
      en: 'One Room Studio started in autumn 2025 in a small Seoul workspace. We care more about taste than scale, more about resonance than runtime. Expect early notes on our first title, Midnight Room, and what comes next.',
    },
  },
  {
    slug: 'midnight-room-devlog-01',
    date: '2026-01-22',
    category: 'devlog',
    title: {
      ko: '«미드나잇 룸» 개발 일지 #01',
      en: 'Midnight Room — Devlog #01',
    },
    excerpt: {
      ko: '하나의 방 안에서 어떻게 시간을 다르게 흐르게 만들 것인가에 대한 메모.',
      en: 'Notes on bending time inside a single room.',
    },
    body: {
      ko: '같은 공간을 반복해서 보여주되, 매번 다르게 보이게 하는 것이 이 게임의 핵심입니다. 이번 일지에서는 조명, 가구의 미세한 위치 변화, 그리고 사운드 디자인이 어떻게 시간을 다르게 흐르게 만드는지 정리했습니다.',
      en: 'The core idea: show the same space again and again, but make it feel different every time. This devlog covers how lighting, micro-shifts in furniture placement, and sound design carry the burden of "time" in a single-room game.',
    },
  },
  {
    slug: 'paper-tower-launch',
    date: '2025-09-18',
    category: 'announcement',
    title: {
      ko: '«페이퍼 타워» 정식 출시',
      en: 'Paper Tower is out now',
    },
    excerpt: {
      ko: '편지로 도시를 짓는 캐주얼 빌더 «페이퍼 타워»가 정식 출시되었습니다.',
      en: 'Paper Tower — our letter-driven city builder — is officially out.',
    },
    body: {
      ko: 'Steam, App Store, Google Play에서 모두 만나보실 수 있습니다. 출시를 기다려주신 모든 분께 감사드립니다.',
      en: 'Available now on Steam, App Store, and Google Play. Thank you for waiting.',
    },
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return news.find((n) => n.slug === slug);
}

export function getRecentNews(limit = 3): NewsItem[] {
  return [...news]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, limit);
}
