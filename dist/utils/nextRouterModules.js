let cachedModules;
/**
 * Lazily loads and caches Next.js router modules (`next/router`, `next/navigation`).
 * Both may be present in the same project; availability at runtime depends on context.
 */
export function getNextRouterModules() {
    if (cachedModules)
        return cachedModules;
    let pages = null;
    let app = null;
    try {
        // `next/router` would bundle the whole Pages Router into App Router builds;
        // the compat hook only reads its context and returns null outside it.
        pages = require("next/compat/router");
    }
    catch {
        // Pages Router not available
    }
    try {
        app = require("next/navigation");
    }
    catch {
        // App Router not available
    }
    cachedModules = { pages, app };
    return cachedModules;
}
export function stripQueryAndHash(path) {
    const [withoutHash] = path.split("#");
    const [pathname] = withoutHash.split("?");
    return pathname || "/";
}
