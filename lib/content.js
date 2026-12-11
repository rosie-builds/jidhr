import { GRADES, TOPICS, CHAPTERS_A } from './curriculum-a';
import { CHAPTERS_B } from './curriculum-b';
import { LESSONS } from './lessons';
import { PRACTICE } from './practice';

export const CHAPTERS = [...CHAPTERS_A, ...CHAPTERS_B];
export { GRADES, TOPICS };

export const LANGS = ['ar', 'en'];
export const DEFAULT_LANG = 'ar';
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '/jidhr';

export const asset = (p) => `${BASE}${p}`;

export const isLang = (v) => v === 'ar' || v === 'en';

export function getChapter(slug) {
  return CHAPTERS.find((c) => c.slug === slug) || null;
}

export function getGrade(id) {
  return GRADES.find((g) => g.id === id) || null;
}

export function chaptersFor(grade, branch) {
  return CHAPTERS.filter((c) => c.grade === grade && c.branches.includes(branch));
}

export function allLessons(chapter) {
  return chapter.units.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u })));
}

export function lessonBody(chapterSlug, lessonSlug) {
  return LESSONS[`${chapterSlug}/${lessonSlug}`] || null;
}

export function practiceFor(slug) {
  return PRACTICE[slug] || [];
}

export function topicLabel(topicId, lang) {
  const t = TOPICS[topicId];
  return t ? t[lang] || t.ar : topicId;
}

export function chapterMinutes(chapter) {
  return allLessons(chapter).reduce((n, l) => n + l.duration, 0);
}

export function nextChapter(chapter) {
  const same = chaptersFor(chapter.grade, chapter.branches[0]);
  const i = same.findIndex((c) => c.slug === chapter.slug);
  return i >= 0 && i < same.length - 1 ? same[i + 1] : null;
}

export function prevLesson(chapter, lessonSlug) {
  const ls = allLessons(chapter);
  const i = ls.findIndex((l) => l.slug === lessonSlug);
  return i > 0 ? ls[i - 1] : null;
}

export function nextLesson(chapter, lessonSlug) {
  const ls = allLessons(chapter);
  const i = ls.findIndex((l) => l.slug === lessonSlug);
  return i >= 0 && i < ls.length - 1 ? ls[i + 1] : null;
}

export const chapterHref = (lang, slug) => `/${lang}/chapter/${slug}/`;
export const lessonHref = (lang, slug, lesson) => `/${lang}/chapter/${slug}/lesson/${lesson}/`;
