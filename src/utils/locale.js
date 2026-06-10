// Language <-> URL helpers. Arabic lives under a `/ar` path prefix so each
// language has its own indexable URL (e.g. /about and /ar/about).

// Remove a leading `/ar` segment, returning the bare (English) path.
export const stripLangPrefix = (pathname) => {
  if (pathname === '/ar') return '/';
  if (pathname.startsWith('/ar/')) return pathname.slice(3); // '/ar/about' -> '/about'
  return pathname;
};

// Which language does this URL path represent?
export const langFromPath = (pathname) =>
  pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';

// Map a bare/absolute path to the URL for the given language.
// localizePath('/about', 'ar') -> '/ar/about'; localizePath('/about', 'en') -> '/about'
export const localizePath = (to, lang) => {
  if (typeof to !== 'string' || !to.startsWith('/')) return to; // leave hashes/externals alone
  const bare = stripLangPrefix(to);
  if (lang !== 'ar') return bare;
  return bare === '/' ? '/ar' : `/ar${bare}`;
};
