<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Sine Wave Generator Website Runbook

Domain: sine-wave-generator.com · Repository:
sebastienrousseau/sine-wave-generator.github.io · Worker: sine-wave-generator
Last verified: 2026-12-08

Part 2 of `WEBSITE-STANDARD.md` with the placeholders filled:
{{SITE}} Sine Wave Generator, {{OUTPUT_DIR}} `public`, {{CONTACT}}
<https://github.com/sebastienrousseau/sine-wave-generator/security/advisories/new>,
{{POLICY_URL}} <https://github.com/sebastienrousseau/sine-wave-generator/security/policy>,
{{RETIRED}} the root asset paths of the 0.0.3 site (`/main.js`,
`/example.js`, `/audio-sync.js`, `/reactQuickstart.js`, `/LICENSE` to
`/vendor/sine-wave-generator/0.0.3/`, `/favicon.ico` to cloudcdn.pro),
answered by `static/_redirects`; every page keeps its URL. Until the
cutover, the apex is served by GitHub Pages from the library repository
sebastienrousseau/sine-wave-generator (`docs/`, cname
sine-wave-generator.com).

## 1. Hosting and deploy

- [x] Workers named by product and type
  (2026-12-29: `sine-wave-generator` is now `sine-wave-generator-site` and `sine-wave-generator-preview` is now
  `sine-wave-generator-site-preview`; earlier entries use the old names.)
- [x] wrangler config: preview and env.production, route sine-wave-generator.com/*
  (2026-12-08: `wrangler.jsonc`, `sine-wave-generator-preview` with
  workers_dev, `env.production` `sine-wave-generator` with route
  `sine-wave-generator.com/*`, zone `sine-wave-generator.com`;
  `wrangler@4.168.0 deploy --dry-run` for both returned "--dry-run:
  exiting now" with the ASSETS binding.)
- [x] not_found_handling 404-page; html_handling auto-trailing-slash
  (2026-12-08, `wrangler dev`: `/no-such-page` 404, `/404` 404,
  `/getting-started` 307 to `/getting-started/`, `/docs/api/index.html`
  307 to `/docs/api/`.)
- [x] Deploy workflow: preview on pull requests, production from main
  (2026-12-08: `deploy-cloudflare.yml`: dry run on pull requests, preview
  on `feat/**` pushes, production from `main` gated on the
  `SINE_WAVE_GENERATOR_APEX_CUTOVER` variable.)
- [ ] Deploy token created by the owner and stored as a secret.
  Pending: the owner's `/tmp/sine-wave-generator.github.io/finish-release.sh`
  sets both secrets on the new repository.
- [x] GitHub Pages kept as fallback until one release has shipped.
  Not applicable: this repository never published to GitHub Pages; the
  library repository's Pages site is deleted only after this site serves
  the apex from its Worker.

## 2. Cloudflare zone

- [ ] DNSSEC on, DS at registrar, AD returned.
  Pending: owner zone script (2026-12-08: `dig +dnssec @1.1.1.1` flags
  `qr rd ra`, no `ad`).
- [x] Apex and www proxied; verification records DNS-only
  (2026-12-08: apex and www resolve to Cloudflare 104.21.10.252 and
  172.67.131.190; the two google-site-verification records are TXT.)
- [x] SPF -all, DMARC reject, null MX, empty DKIM
  (2026-12-08: `v=spf1 -all`; `p=reject; sp=reject`; MX `0 .`;
  `*._domainkey` `v=DKIM1; p=`.)
- [x] CAA (2026-12-08: issue and issuewild for comodoca.com, digicert.com,
  letsencrypt.org, pki.goog, ssl.com.)
- [ ] Full (strict), TLS >= 1.2, TLS 1.3, Always HTTPS, HTTPS rewrites.
  Pending: owner zone script (2026-12-08: `http://` answers 301 to
  `https://`; the other settings need the API).
- [x] HSTS 12 months, includeSubDomains, preload; preload list submitted
  (2026-12-08: `strict-transport-security: max-age=31536000;
  includeSubDomains; preload` on the apex. Preload submission not
  verified.)
- [x] Redirect 1: retired paths, ordered first.
  Not applicable at the zone: no page URL changed; the retired asset
  paths are answered by `static/_redirects` (`wrangler dev`: `/main.js`
  301 to the vendored copy, `/favicon.ico` 301 to cloudcdn.pro).
- [ ] Redirect 2: www to apex, one hop, both schemes.
  Pending: owner zone script (2026-12-08:
  `http://www.sine-wave-generator.com/examples/?q=1` takes two hops).
- [ ] Redirect 3: /index.html to directory.
  Pending: owner zone script (the Worker answers 307, not 301).
- [ ] Redirect 4: trailing slash.
  Pending: owner zone script (the Worker answers 307, not 301).
- [ ] Security headers rule, CSP covering every third-party host.
  Pending: owner zone script. The zone today sends
  `Permissions-Policy: ... microphone=()`, which blocks the
  microphone demos on Examples and React quickstart; the rule must allow
  `microphone=(self)`. `static/_headers` sends the same headers with
  `microphone=(self)`, so the workers.dev preview answers alike; the
  zone script checks that its rule and `static/_headers` agree. The page
  CSP is in the theme's `<meta>`:
  images from cloudcdn.pro, `media-src 'self' blob:` for the recorder.
- [ ] Cache rule for fingerprinted assets. Pending: owner zone script.
- [ ] WAF managed rules and the scanner/method block rule. Pending: owner
  zone script.
- [ ] Rate limit, log read after one week. Pending: owner zone script.
- [ ] Bot Fight Mode off, no AI-crawler block, Email Obfuscation off.
  Pending: owner zone script (2026-12-08: the live apex carries an
  injected `/cdn-cgi/content` link and a challenge-platform script, so a
  bot or crawler feature is on).
- [x] security.txt: Contact, Policy, Expires (2026-12-08, `wrangler dev`:
  `/.well-known/security.txt` and `/security.txt` 200, the same file,
  `Expires: 2027-12-01`. Cloudflare's managed security.txt may shadow it
  on the live zone: check after the cutover.)

## 3. Build

- [x] ssg at the latest release, pinned in mise (2026-12-08: `mise.toml`
  `"cargo:ssg" = "0.0.77"`; CI checks the release archive SHA-256
  `4e2633b0...5452`.)
- [x] Post-build script idempotent; drops unpublished outputs
  (2026-12-08: `post-build.py` run twice and `prune-output.py` run twice
  gave identical trees; `.meta/`, `.ssg-cache/`, `.ssg/`,
  `.ssg-plugin-cache.json`, build reports, `news-sitemap.xml`, `CNAME`,
  nested sitemap/rss/robots/manifest copies and `/404/` are removed.)
- [x] No development host in the output (2026-12-08: `check-seo.py`
  0 problems.)

## 4. Pages and SEO

- [x] Canonical, og:url, hreflang, sitemap and links use /x/
  (2026-12-08: `check-seo.py public`: 0 problems.)
- [x] Titles <= 60, descriptions 110 to 160, unique (2026-12-08: titles
  28 to 49 characters; descriptions 114 to 145.)
- [x] One h1 per page (2026-12-08: `ssg audit` html5 gate OK.)
- [x] noindex on 404, thank-you and retired pages; not in the sitemap
  (2026-12-08: `404.html` carries `noindex, follow`; the sitemap lists the
  8 pages only.)
- [x] JSON-LD valid (2026-12-08: `ssg audit` jsonld gate OK: WebSite,
  Organization, SoftwareApplication, WebPage.)
- [x] llms.txt (2026-12-08: the curated `llms.txt` and `llms-full.txt` of
  the 0.0.3 release, at the root.)
- [ ] Every external link 200; forms post to real endpoints. Pending:
  `ssg audit` without `--skip-network` once the site is live. No forms.
- [x] Image alt, width and height; social cards (2026-12-08: the one
  image, the logo, has alt, width and height. Social card: the
  512x512 icon from cloudcdn.pro; no 1200x630 card exists there yet.)

## 5. Search consoles

- [ ] Google Search Console verified; sitemap submitted; old ones removed.
  Pending: owner (two google-site-verification TXT records exist).
- [ ] Bing Webmaster Tools verified; sitemap submitted. Pending: owner.
- [ ] Ahrefs Webmaster Tools verified; site audit run. Pending: owner.
- [ ] Fixed issues sent for validation after the release. Pending: owner.

## 6. Release

- [ ] feat/v0.0.2 pull request, preview checked, merged. Pending: the
  repository is created and the PR opened by the owner's finish script.

## 7. Verification (live domain, after deploy)

- [ ] Every check in WEBSITE-STANDARD.md section 7 passes. Pending: the
  cutover.

## Log

- 2026-12-08: site ported from the 0.0.3 release to ssg 0.0.77; `make
  build` passes; `wrangler dev` serves every page 200, `/no-such-page`
  404; headless Chromium on every page: no console error, the same
  canvases drawn as on the live 0.0.3 site (home 3, examples 5 in view,
  react-quickstart 4, playground 2, showcase 4), requests only to the
  site and cloudcdn.pro.
