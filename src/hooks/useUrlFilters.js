import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebouncedValue } from './useDebouncedValue';

/**
 * Parse a positive integer from a URL value; anything else gives null.
 * @param {string | null} value
 * @returns {number | null}
 */
export const readPositiveInt = (value) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
};

/**
 * Setters for list filters stored in the URL, so a refresh, the back button
 * or a shared link shows the same results.
 */
export const useUrlParamSetters = () => {
  const [, setSearchParams] = useSearchParams();

  /** Set (or clear, when empty) one filter and go back to page 1. */
  const setParam = useCallback(
    (key, value) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        if (value === null || value === undefined || value === '') params.delete(key);
        else params.set(key, String(value));
        params.delete('page');
        return params;
      });
    },
    [setSearchParams]
  );

  const setPage = useCallback(
    (page) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        if (page > 1) params.set('page', String(page));
        else params.delete('page');
        return params;
      });
    },
    [setSearchParams]
  );

  const clearAll = useCallback(() => setSearchParams({}), [setSearchParams]);

  return { setParam, setPage, clearAll };
};

/**
 * A text box bound to one URL parameter. The box updates instantly; the URL
 * (and therefore the request) only updates once typing pauses.
 * @param {string} key
 * @param {number} delay
 * @returns {[string, (value: string) => void]}
 */
export const useUrlTextParam = (key, delay = 400) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlValue = searchParams.get(key) || '';
  const [input, setInput] = useState(urlValue);
  const debounced = useDebouncedValue(input, delay);
  const lastSynced = useRef(urlValue);

  // URL changed from outside (back/forward, reset): show it in the box.
  useEffect(() => {
    if (urlValue !== lastSynced.current) {
      lastSynced.current = urlValue;
      setInput(urlValue);
    }
  }, [urlValue]);

  // Typing paused: write the value to the URL and return to page 1.
  useEffect(() => {
    const next = debounced.trim();
    if (next === lastSynced.current) return;
    lastSynced.current = next;
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        if (next) params.set(key, next);
        else params.delete(key);
        params.delete('page');
        return params;
      },
      { replace: true }
    );
  }, [debounced, key, setSearchParams]);

  return [input, setInput];
};
