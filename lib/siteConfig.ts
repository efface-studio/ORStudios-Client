export const siteConfig = {
  name: {
    ko: '원룸스튜디오',
    en: 'One Room Studio',
  },
  legalName: {
    ko: '(주) 원룸스튜디오',
    en: 'One Room Studio Inc.',
  },
  shortName: 'orstudio',
  businessNumber: '830-81-06763',
  businessTypes: {
    ko: ['응용소프트웨어 개발 및 공급업', '게임물제작/배급업'],
    en: ['Application Software Development & Supply', 'Game Production/Distribution'],
  },
  url: 'https://orstudio.kr',
  email: {
    business: 'gpffps2000@orstudios.net',
    press: 'gpffps2000@orstudios.net',
    careers: 'gpffps2000@orstudios.net',
  },
  phone: '010-9765-8278',
  address: {
    ko: '(04177) 서울 마포구 마포대로4다길 18, 강변한신코아빌딩 1518호',
    en: 'Gangbyeon Hansin Coa Bldg. #1518, 18 Mapodarogil 4, Mapo-gu, Seoul 04177, Korea',
  },
  social: [
    { label: 'X / Twitter', href: 'https://x.com/' },
    { label: 'YouTube', href: 'https://youtube.com/' },
    { label: 'Discord', href: 'https://discord.com/' },
    { label: 'Steam', href: 'https://store.steampowered.com/' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
