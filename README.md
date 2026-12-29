<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

<p align="center">
  <img src="https://cloudcdn.pro/clients/sinewavegenerator/v1/logos/sinewavegenerator.svg" alt="Sine Wave Generator logo" width="128" />
</p>

<h1 align="center">sine-wave-generator.com</h1>

<p align="center">
  The website for Sine Wave Generator, the JavaScript library for generating animated sine waves on a canvas. Built with the Static Site Generator (ssg) and the waveform theme.
</p>

<p align="center">
  <a href="https://github.com/sebastienrousseau/sine-wave-generator.github.io/actions"><img src="https://img.shields.io/github/actions/workflow/status/sebastienrousseau/sine-wave-generator.github.io/deploy-cloudflare.yml?style=for-the-badge&logo=github" alt="Build" height="28" /></a>
  <a href="LICENSE-MIT"><img src="https://img.shields.io/badge/license-Apache--2.0%20OR%20MIT-blue.svg?style=for-the-badge" alt="License: Apache-2.0 OR MIT" height="28" /></a>
</p>

---

## What this repository is

sine-wave-generator.com introduces the
[Sine Wave Generator](https://github.com/sebastienrousseau/sine-wave-generator)
library with live canvas demos: Get started, a React quickstart, the
examples gallery, the playground, the API reference, guides and a
showcase. Every demo runs on the released library, version 0.0.3,
served from this site under `/vendor/sine-wave-generator/0.0.3/` with its
licence; no third-party CDN is involved.

## Build

The site is built with [ssg](https://github.com/sebastienrousseau/static-site-generator)
0.0.77, pinned in `mise.toml`:

```sh
mise install          # ssg, as pinned in mise.toml
make build            # build into public/ and run every check
make serve            # build, then serve on http://127.0.0.1:8000
```

`make build` fails on any of: ssg's quality gate, a dangling `#fragment`,
an SRI hash that does not match its file, any `ssg audit` gate, a
non-canonical URL (`scripts/check-seo.py`), or a vendored library file
that differs from the release (`SHA256SUMS`).

| Path | What it holds |
| :--- | :--- |
| `_posts/` | The pages: front matter and each page's HTML, ported from the 0.0.3 site |
| `_layouts/` | The waveform theme, copied from `themes/waveform` in [ssg-themes](https://github.com/sebastienrousseau/ssg-themes.github.io) by `make theme-sync` |
| `_data/brand.json` | The site's name, links, logo and page scripts; `scripts/brand.py` writes them into each page's front matter (ssg gives layouts no globals) and `make build` fails when a page is stale |
| `static/` | Files published at the site root: `llms.txt`, `llms-full.txt`, `_redirects`, `_headers` (security headers, with `microphone=(self)` for the audio demos) and the vendored library release |
| `scripts/` | The post-build steps and checks `make build` runs |
| `worker/` | The Worker script that answers `/404` with a 404 status |
| `wrangler.jsonc` | The Cloudflare Workers configuration |
| `docs/WEBSITE-RUNBOOK.md` | The website standard's runbook for this site |

Images load only from [cloudcdn.pro](https://cloudcdn.pro/).

## Deploy

The site is served by Cloudflare Workers static assets
(`.github/workflows/deploy-cloudflare.yml`): a dry run on pull requests, a
preview Worker (`sine-wave-generator-site-preview` on workers.dev) on
`feat/**` pushes, and the production Worker (`sine-wave-generator-site`, route
`sine-wave-generator.com/*`) from `main`. Production deploys only when the
repository variable `SINE_WAVE_GENERATOR_APEX_CUTOVER` is `true`.

## License

Dual-licensed under either of [Apache License, Version 2.0](LICENSE-APACHE)
or [MIT](LICENSE-MIT), at your option. The vendored library release keeps
its own licence (Apache-2.0), and the React bundle in it keeps React's
(MIT); both are published next to the files.
