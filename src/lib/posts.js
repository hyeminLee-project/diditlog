const modules = import.meta.glob('../posts/*/*.md', { eager: true });

export const LANGS = ['en', 'ko'];
export const CATEGORIES = ['try', 'build', 'learn', 'log'];

export const posts = Object.entries(modules)
  .map(([path, mod]) => {
    const [, lang, slug] = path.match(/posts\/([^/]+)\/([^/]+)\.md$/);
    return { lang, slug, ...mod.frontmatter, Content: mod.Content };
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export const postsIn = (lang) => posts.filter((p) => p.lang === lang);
export const langsFor = (slug) => posts.filter((p) => p.slug === slug).map((p) => p.lang);

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => base + path;
export const homeUrl = (lang) => url(lang === 'en' ? '/' : `/${lang}/`);
export const postUrl = (p) => url(`/${p.lang}/${p.slug}/`);

export const formatDate = (date, lang) =>
  new Date(date).toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });

export const t = {
  en: {
    tagline: 'A digital journal of AI, engineering, and creative experiments.',
    latest: 'Latest entries.', journal: 'Journal', back: '← Journal',
    empty: 'No entries yet.', footer: 'Always in beta.',
  },
  ko: {
    tagline: 'AI, 엔지니어링, 창작 실험을 기록하는 디지털 저널.',
    latest: '최근 기록.', journal: '저널', back: '← 저널',
    empty: '아직 기록이 없습니다.', footer: 'Always in beta.',
  },
};
