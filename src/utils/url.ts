/**
 * Prefix a root-relative path with the site's configured `base`
 * (astro.config.mjs). Leaves absolute URLs (http:, mailto:, etc.) untouched.
 *
 *   withBase("/")            -> "/my-portfolio/"
 *   withBase("/posts/foo")   -> "/my-portfolio/posts/foo"
 */
export function withBase(path: string): string {
    if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith("//")) return path;
    const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
    const clean = path.startsWith("/") ? path : `/${path}`;
    return `${base}${clean}`;
}

/** Strip a trailing slash (except for the bare root) so paths compare equal. */
export function normalizePath(path: string): string {
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
}
