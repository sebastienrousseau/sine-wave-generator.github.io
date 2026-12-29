# Changelog

All notable changes to sine-wave-generator.com are documented here. The
format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- The Cloudflare Workers say what they are: `sine-wave-generator` is now `sine-wave-generator-site` and
  `sine-wave-generator-preview` is now `sine-wave-generator-site-preview`. The route and the site are
  unchanged.

## [0.0.2]

### Added

- The sine-wave-generator.com site, built with ssg 0.0.77 on the
  waveform theme from ssg-themes: the eight pages of the 0.0.3 site at their
  URLs (home, Get started, React quickstart, Examples, Playground, API
  reference, Guides, Showcase), ported from the release's page templates,
  and a 404 page served with a 404 status.
- The library and its demos served from the site itself: `dist/` of the
  npm release 0.0.3, checked against `SHA256SUMS` on every build, with its
  Apache-2.0 licence and React's MIT licence. The old root paths
  (`/main.js`, `/example.js`, `/audio-sync.js`, `/reactQuickstart.js`,
  `/LICENSE`, `/favicon.ico`) answer 301.
- Hosting on Cloudflare Workers static assets:
  `sine-wave-generator-preview` on workers.dev for feature branches and
  `sine-wave-generator` on `sine-wave-generator.com/*` from `main`, held
  back until `SINE_WAVE_GENERATOR_APEX_CUTOVER` is `true`.
- Build checks: ssg's quality gate and audit, fragment and SRI checks,
  canonical URL checks; CodeQL and Dependabot for the workflows' actions;
  `security.txt` at both RFC 9116 paths.
- `static/_headers`: HSTS, `Permissions-Policy` with `microphone=(self)`
  for the audio demos, and the zone's other security headers, so the
  workers.dev preview sends them too.
- `_data/brand.json` and `scripts/brand.py`: the site's name, links and
  page scripts, written into each page's front matter.

### Fixed

- The API links on the home page and Guides (`/docs/api/#addwave` and
  others) now land on their rows of the Methods table.
- The page Content Security Policy allows no inline styles, so the five
  style attributes of the 0.0.3 pages became classes in the theme.
- Every animation has a pause button and slows under reduced motion;
  canvases sit on opaque stages with no text over them, and the
  full-page background canvas and loading overlay are gone.
- The library is served as `sine-wave-generator.js` (the release's
  `dist/main.js`, unchanged): ssg rewrote any file named `main.js` to the
  theme's own script. The showcase headings no longer skip a level.

## [0.0.1]

### Added

- The repository: README, licences and VERSION.
