const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site-relative path with the configured base path. */
export const withBase = (path = ''): string => `${base}/${path.replace(/^\//, '')}`;
