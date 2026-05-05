import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createThemeStore() {
  const getInitialTheme = () => {
    if (!browser) return 'dark';
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const { subscribe, set, update } = writable(getInitialTheme());

  return {
    subscribe,
    toggle: () => {
      update((current) => {
        const next = current === 'dark' ? 'light' : 'dark';
        if (browser) {
          localStorage.setItem('theme', next);
          document.documentElement.setAttribute('data-theme', next);
        }
        return next;
      });
    },
    init: () => {
      if (browser) {
        document.documentElement.setAttribute('data-theme', getInitialTheme());
      }
    }
  };
}

export const theme = createThemeStore();
