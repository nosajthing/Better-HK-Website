export const locales = ['en', 'zh-hant', 'zh-hans'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  'en': 'English',
  'zh-hant': '繁體中文',
  'zh-hans': '简体中文',
};

export const localeFlags: Record<Locale, string> = {
  'en': '🇬🇧',
  'zh-hant': '🇭🇰',
  'zh-hans': '🇨🇳',
};
