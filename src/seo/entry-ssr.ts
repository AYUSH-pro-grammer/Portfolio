// Build-time entry for scripts/prerender.mjs (bundled with `vite build --ssr`, so
// image imports resolve to the same hashed /assets URLs as the client build).
export { metaFor, allPaths, absolute, SITE } from "./meta";
export { guides } from "../data/guides";
