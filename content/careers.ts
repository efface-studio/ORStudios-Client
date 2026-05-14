export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'intern';

export type Career = {
  slug: string;
  title: { ko: string; en: string };
  team: { ko: string; en: string };
  employmentType: EmploymentType;
  location: { ko: string; en: string };
  description: { ko: string; en: string };
  applyUrl?: string;
  open: boolean;
};

export const careers: Career[] = [
  {
    slug: 'gameplay-programmer',
    title: { ko: '게임플레이 프로그래머', en: 'Gameplay Programmer' },
    team: { ko: '엔지니어링', en: 'Engineering' },
    employmentType: 'full-time',
    location: { ko: '서울 / 하이브리드', en: 'Seoul / Hybrid' },
    description: {
      ko: 'Unity 기반 1인칭 어드벤처 «미드나잇 룸»의 게임플레이 시스템을 설계·구현합니다. 작은 팀에서 폭넓은 영역을 맡고 싶은 분께 잘 맞습니다.',
      en: 'Design and build gameplay systems for our Unity-based first-person adventure Midnight Room. A great fit for engineers who want broad ownership in a small team.',
    },
    open: true,
  },
  {
    slug: 'technical-artist',
    title: { ko: '테크니컬 아티스트', en: 'Technical Artist' },
    team: { ko: '아트', en: 'Art' },
    employmentType: 'full-time',
    location: { ko: '서울 / 하이브리드', en: 'Seoul / Hybrid' },
    description: {
      ko: '시네마틱한 룩과 인디 스튜디오 규모에서 유지 가능한 파이프라인 사이의 균형을 잡아주실 분을 찾습니다.',
      en: 'Help us balance a cinematic look with a pipeline that an indie team can actually maintain.',
    },
    open: true,
  },
];

export function getOpenCareers(): Career[] {
  return careers.filter((c) => c.open);
}
