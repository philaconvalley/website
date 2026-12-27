/**
 * Astro integration: makes sure Sentry can read this build's errors, then takes
 * the source maps out of the site.
 *
 * A source map is the answer key for minified code. Sentry needs it; visitors
 * should not get it. The Sentry plugin in astro.config.mjs uploads the maps
 * while the site builds. This runs after that, in every build:
 *   1. Every browser bundle with a Sentry debug ID must have a usable map next
 *      to it, or the build fails.
 *   2. Every map is deleted from the output, even when step 1 fails.
 *
 * Why it fails the build: this broke twice with nothing but a line in a build
 * log nobody reads. First there was no token. Then, with the token in, Astro
 * had source maps off, so the plugin uploaded nothing. Step 1 needs no token,
 * so CI catches the second kind on the pull request that causes it.
 *
 * What it cannot see is the upload itself. If Sentry is down or refuses the
 * token, the plugin logs an error and the site still ships: an outage at Sentry
 * should not stop us from publishing. It also cannot see whether Sentry reads
 * the map correctly. After changing the Sentry plugin or the bundler, open
 * /#sentry-smoke-test on the live site: Sentry should name src/scripts/errors.ts.
 */
import { readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEBUG_ID = /sentry-dbid-([0-9a-f-]{36})/i;

/** The problem with one bundle's map, or null when Sentry can use it. */
async function problemWith(bundle, debugId) {
  let map;
  try {
    map = JSON.parse(await readFile(`${bundle}.map`, 'utf8'));
  } catch (error) {
    return error.code === 'ENOENT' ? 'has no source map' : 'has a source map that is not JSON';
  }
  if (!map.mappings || !map.sources?.length) return 'has an empty source map';
  // Only builds without a token write the ID into the map here. With a token,
  // the plugin writes it into the copy it uploads.
  if (map.debug_id && map.debug_id !== debugId) return 'has the source map of another bundle';
  return null;
}

/** Checks the maps under `dist`, deletes them all, and says what it found. */
export async function checkAndRemoveSourceMaps(dist) {
  const files = await readdir(dist, { recursive: true });
  const problems = [];
  let checked = 0;
  for (const file of files.filter((name) => /^_astro[\\/].*\.js$/.test(name)).sort()) {
    const bundle = join(dist, file);
    const debugId = (await readFile(bundle, 'utf8')).match(DEBUG_ID)?.[1];
    if (!debugId) continue;
    checked += 1;
    const problem = await problemWith(bundle, debugId);
    if (problem) problems.push(`${file} ${problem}`);
  }
  if (checked === 0) problems.push('no browser bundle has a Sentry debug ID');

  const maps = files.filter((name) => name.endsWith('.map'));
  await Promise.all(maps.map((name) => rm(join(dist, name))));
  return { checked, removed: maps.length, problems };
}

export default function sourceMaps() {
  return {
    name: 'source-maps',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const { checked, removed, problems } = await checkAndRemoveSourceMaps(fileURLToPath(dir));
        if (problems.length > 0) {
          throw new Error(
            `Sentry could not turn this build's errors into file names:\n- ${problems.join('\n- ')}\n` +
              'Source maps are set up in astro.config.mjs and checked in scripts/source-maps.mjs.',
          );
        }
        logger.info(`${checked} bundles have a source map. Removed ${removed} maps from the site.`);
      },
    },
  };
}
