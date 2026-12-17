import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 *
 * The repo is `s9606105.github.io` (a user site), so the site lives at the
 * domain root: no `basePath` and no `assetPrefix`. If this is ever moved to a
 * project site (`user.github.io/<repo>`), both must be set to `/<repo>` — and
 * the plain `<a href="/chem">` / `/chem/_next/...` paths inside
 * `public/chem/` would need rebuilding with the same prefix.
 *
 * What a static export cannot do, and where it went:
 *   - Route handlers that read the request (`src/app/api/*`) → moved to
 *     `server-api/`, not built. Client code reaches them through
 *     `src/lib/api.ts` when `NEXT_PUBLIC_API_BASE` points at a deployment.
 *   - `headers()` (security headers) → GitHub Pages sets its own and does not
 *     let a site add more. Nothing to configure here.
 *   - `rewrites()` for `/chem` → not needed: with `trailingSlash: true`
 *     GitHub Pages serves `/chem/` from `public/chem/index.html` natively, and
 *     redirects `/chem` to `/chem/`.
 */
const nextConfig: NextConfig = {
  output: "export",

  // `/about` is emitted as `about/index.html`, the shape GitHub Pages (and the
  // pre-built chem platform in public/chem, exported the same way) expects.
  trailingSlash: true,

  // The default image loader needs a Next server. Nothing uses next/image
  // today; this keeps it working if someone adds one.
  images: { unoptimized: true },

  poweredByHeader: false,

  /**
   * Dev only. `next dev` serves `public/` by exact path and won't resolve the
   * directory `public/chem/lab/` to its `index.html`, so `/chem/` would 404
   * while developing. GitHub Pages does resolve it, so the exported site needs
   * none of this — and `rewrites()` must not exist in a static export build.
   *
   * `fallback` (not `beforeFiles`) on purpose: it only runs for paths that
   * would otherwise 404, so the platform's own JS/CSS/font files are still
   * served as real files rather than rewritten into their parent directory.
   */
  ...(process.env.NODE_ENV === "development"
    ? {
        async rewrites() {
          return {
            beforeFiles: [],
            afterFiles: [],
            fallback: [
              { source: "/chem", destination: "/chem/index.html" },
              { source: "/chem/:path*", destination: "/chem/:path*/index.html" },
            ],
          };
        },
      }
    : {}),
};

export default nextConfig;
