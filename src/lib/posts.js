const modules = import.meta.glob('../posts/*/*.md', { eager: true });

export const LANGS = ['en', 'ko'];
export const CATEGORIES = ['try', 'build', 'learn', 'log'];

// ── 워드프레스 연동 ─────────────────────────────────────────────
// 빌드할 때 이 사이트의 공개 글을 가져옵니다. 규칙은 README의 "워드프레스에서 쓰기" 참고.
const WP_SITE = 'hyeminly.wordpress.com';
const WP_API =
  process.env.WP_API_URL ??
  `https://public-api.wordpress.com/rest/v1.1/sites/${WP_SITE}/posts/?number=100&status=publish`;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
const decode = (text = '') =>
  text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m);

const termNames = (group) => Object.values(group ?? {}).map((term) => decode(term.name ?? '').trim()).filter(Boolean);
const isLang = (name) => ['ko', 'en', '한국어', 'korean', 'english'].includes(name.toLowerCase());
const isKorean = (name) => ['ko', '한국어', 'korean'].includes(name.toLowerCase());
const isNumber = (name) => /^#?\d{3}$/.test(name);
const isSection = (name) => CATEGORIES.includes(name.toLowerCase());
const isDefault = (name) => ['uncategorized', '미분류'].includes(name.toLowerCase());

function fromWordPress(post) {
  const categories = termNames(post.categories);
  const tags = termNames(post.tags);
  const all = [...categories, ...tags];
  const lang = all.some(isKorean) ? 'ko' : 'en';
  const category = (all.find(isSection) ?? 'log').toLowerCase();
  const number = all.find(isNumber)?.replace('#', '');
  const plain = (name) => !isLang(name) && !isNumber(name) && !isSection(name) && !isDefault(name);
  const series = categories.find(plain) ?? category.toUpperCase();
  const topic = tags.filter(plain).join(' · ');
  return {
    lang,
    slug: post.slug.replace(/-(ko|en)$/, ''),
    title: decode(post.title),
    date: post.date,
    series,
    number,
    category,
    topic,
    html: post.content,
    source: 'wordpress',
  };
}

async function fetchWordPress() {
  if (process.env.WP_SYNC === 'off') return [];
  try {
    const response = await fetch(WP_API);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return (data.posts ?? []).map(fromWordPress);
  } catch (error) {
    // 배포 중에 실패하면 빌드를 멈춰 기존 사이트를 그대로 둡니다. 로컬에서는 경고만 하고 계속합니다.
    if (process.env.CI) throw new Error(`WordPress 글을 가져오지 못했습니다: ${error.message}`);
    console.warn(`[diditlog] WordPress 글을 가져오지 못해 마크다운 글만 표시합니다: ${error.message}`);
    return [];
  }
}

// ── 글 목록 ────────────────────────────────────────────────────
const local = Object.entries(modules).map(([path, mod]) => {
  const [, lang, slug] = path.match(/posts\/([^/]+)\/([^/]+)\.md$/);
  return { lang, slug, ...mod.frontmatter, Content: mod.Content, source: 'markdown' };
});

// 같은 언어와 주소의 글이 양쪽에 있으면 마크다운 글이 우선합니다.
const taken = new Set(local.map((p) => `${p.lang}/${p.slug}`));
const remote = (await fetchWordPress()).filter((p) => !taken.has(`${p.lang}/${p.slug}`));

export const posts = [...local, ...remote].sort((a, b) => new Date(b.date) - new Date(a.date));

export const postsIn = (lang) => posts.filter((p) => p.lang === lang);
export const langsFor = (slug) => posts.filter((p) => p.slug === slug).map((p) => p.lang);
export const kicker = (p) => [p.series, p.number].filter(Boolean).join(' / ');
export const meta = (p, lang) => [p.topic, formatDate(p.date, lang)].filter(Boolean).join(' · ');

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => base + path;
export const homeUrl = (lang) => url(lang === 'en' ? '/' : `/${lang}/`);
export const postUrl = (p) => url(`/${p.lang}/${p.slug}/`);

export function formatDate(date, lang) {
  // 워드프레스 날짜는 시간대가 붙은 문자열이라, 쓴 날짜 그대로 보이도록 앞의 연-월-일만 씁니다.
  const day = typeof date === 'string' ? new Date(date.slice(0, 10)) : new Date(date);
  return day.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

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
