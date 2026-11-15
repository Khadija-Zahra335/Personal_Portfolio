export type Mode = "dark" | "light";

export const DEFAULT_THEME = "theme-dark";
export const THEME_STORAGE_KEY = "kz-mode";

/**
 * Runs in <head> before first paint: uses the visitor's saved choice,
 * otherwise their device setting, so the page never flashes the wrong mode.
 */
export const themeInitScript = `(function(){try{var m=localStorage.getItem("${THEME_STORAGE_KEY}");if(m!=="light"&&m!=="dark"){m=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}var c=document.documentElement.classList;c.remove("theme-dark","theme-light");c.add("theme-"+m);}catch(e){}})();`;