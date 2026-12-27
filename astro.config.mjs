import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import sourceMaps from './scripts/source-maps.mjs';

// On Vercel, the build injects this project's analytics endpoints into the
// script that `@vercel/analytics/astro` emits. Setting the same value here
// keeps the build that local runs and CI test identical to the one Vercel
// ships. (That script used to be inline, so a mismatch also changed its CSP
// hash and blocked analytics in production. Scripts are no longer inlined;
// see `assetsInlineLimit` below.) The value is public: it appears in every
// page Vercel serves. `??=` keeps Vercel's value authoritative if it is ever set.
process.env.PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG ??=
  '{"analytics":{"scriptSrc":"8caa79cd117a051d/script.js","viewEndpoint":"8caa79cd117a051d/view","eventEndpoint":"8caa79cd117a051d/event","sessionEndpoint":"8caa79cd117a051d/session"},"speedInsights":{"scriptSrc":"1f2058c732f64b32/script.js","endpoint":"1f2058c732f64b32/vitals"}}';

// Without the token, production errors reach Sentry as minified code, and only a
// line in the build log says so. Stop our own production build instead. The
// owner check leaves forks alone: a contributor's Vercel has no token to set.
if (
  process.env.VERCEL_ENV === 'production' &&
  process.env.VERCEL_GIT_REPO_OWNER === 'philaconvalley' &&
  !process.env.SENTRY_AUTH_TOKEN
) {
  throw new Error(
    'SENTRY_AUTH_TOKEN is missing. Add it in Vercel (Production only, org:ci scope). See the Sentry plugin in astro.config.mjs.',
  );
}

// https://astro.build/config
export default defineConfig({
  integrations: [sitemap(), sourceMaps()],
  // The www host is the one Vercel serves; the bare domain redirects to it.
  // Canonical URLs, the sitemap, and og:url all come from this value, so it
  // must name the host that answers 200, not the one that redirects.
  site: 'https://www.philaconvalley.com',
  // One address per page: `/about`, never `/about/`. Every internal link
  // already omits the slash. Before this, canonical tags, og:url, and the
  // sitemap added one, so search and shared links landed on `/about/` and
  // PostHog counted one page as two. vercel.json redirects `/x/` to `/x`
  // (except /games/, whose pages load files by relative path).
  trailingSlash: 'never',
  vite: {
    // Astro turns the browser build's source maps off unless they are set here,
    // and the Sentry plugin takes that as a choice and uploads nothing. `hidden`
    // makes the maps without a link to them in the scripts. sourceMaps() above
    // deletes them once the plugin has uploaded them.
    environments: { client: { build: { sourcemap: 'hidden' } } },
    plugins: [
      // Source maps for Sentry, so a production error points at the real file,
      // line, and function name instead of minified code.
      //   - Every build adds a debug ID to each bundle. That keeps the JS that
      //     CI tests the same as the JS Vercel ships. Only the upload depends
      //     on the token.
      //   - With SENTRY_AUTH_TOKEN (set in Vercel, Production only), the build
      //     uploads the maps to the Sentry project `website`. Without it (local
      //     dev, CI, previews), the upload is skipped and the build still passes.
      //   - Visitors cannot download the maps: scripts/source-maps.mjs checks
      //     and deletes them at the end of every build, token or not.
      //   - telemetry: false stops the plugin reporting build data to Sentry.
      //   - Keep this plugin at 11.16 or newer. Older uploaders do not recognize
      //     the debug ID once Vite has minified it, so they add a second one to
      //     the copy they upload. That moves every line in the map down by one,
      //     and Sentry names the wrong file.
      // The token is a secret: never commit it or print it. It needs only the
      // org:ci scope (Sentry > Settings > Auth Tokens > Organization Tokens).
      sentryVitePlugin({
        org: 'philacon-valley',
        project: 'website',
        authToken: process.env.SENTRY_AUTH_TOKEN,
        telemetry: false,
        sourcemaps: {
          disable: process.env.SENTRY_AUTH_TOKEN ? false : 'disable-upload',
          // Only the browser bundles. Astro's prerender build never ships.
          assets: ['./dist/_astro/**'],
        },
        release: {
          // The deploy's commit, so Sentry can say which deploy an error first
          // appeared in. Vercel sets this at build time.
          name: process.env.VERCEL_GIT_COMMIT_SHA,
          create: Boolean(process.env.SENTRY_AUTH_TOKEN),
        },
      }),
    ],
    build: {
      // Vite inlines any asset under 4 KB as a data: URI. A few @fontsource
      // subsets are that small, and page CSP is `font-src 'self'`, so an
      // inlined font is blocked. Keep fonts as files rather than loosen the
      // policy to allow data:. `undefined` leaves every other asset on the
      // default rule. Guarded by e2e/csp.spec.ts ("blocks nothing on …").
      //
      // Scripts are never inlined either. Astro inlines any script under 4 KB
      // (it reads this same option), and an inline script needs its sha256
      // hand-kept in both CSP policies in vercel.json. When the hash drifted
      // in October, the CSP silently blocked Vercel Analytics for weeks. The
      // Sentry plugin above also adds a debug ID and the commit SHA to every
      // script, which would change an inline script's hash on every deploy.
      // As files, all scripts fall under `script-src 'self'` and need no hash.
      assetsInlineLimit: (filePath) => (/\.(woff2?|m?js)$/.test(filePath) ? false : undefined),
    },
  },
});
