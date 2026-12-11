'use client';

import { useCallback, useEffect, useState } from 'react';

const KEY = 'jidhr.progress.v1';

const empty = { lessons: {}, scores: {} };

function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return { lessons: parsed.lessons || {}, scores: parsed.scores || {} };
  } catch (e) {
    return empty;
  }
}

export default function useProgress() {
  const [state, setState] = useState(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(read());
    setReady(true);
  }, []);

  const commit = useCallback((next) => {
    setState(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch (e) {
      /* storage may be blocked; the session still works */
    }
  }, []);

  const setLesson = useCallback(
    (chapterSlug, lessonSlug, done) => {
      setState((prev) => {
        const lessons = { ...prev.lessons };
        const k = `${chapterSlug}/${lessonSlug}`;
        if (done) lessons[k] = true;
        else delete lessons[k];
        const next = { ...prev, lessons };
        try {
          window.localStorage.setItem(KEY, JSON.stringify(next));
        } catch (e) {
          /* ignore */
        }
        return next;
      });
    },
    []
  );

  const saveScore = useCallback((chapterSlug, correct, total) => {
    setState((prev) => {
      const prevScore = prev.scores[chapterSlug];
      const best = prevScore && prevScore.correct >= correct ? prevScore : { correct, total, at: Date.now() };
      const next = { ...prev, scores: { ...prev.scores, [chapterSlug]: best } };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { state, ready, setLesson, saveScore, commit };
}
