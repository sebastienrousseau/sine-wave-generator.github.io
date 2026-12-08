# SPDX-License-Identifier: Apache-2.0 OR MIT
.PHONY: all build serve theme-sync clean help

all: build

help:
	@echo "make build  - build the site into public/ and run every check"
	@echo "make serve  - build, then serve public/ on http://127.0.0.1:8000"
	@echo "make theme-sync THEME_DIR=<ssg-themes>/themes/waveform - copy _layouts/ from the theme"
	@echo "make clean  - remove build output"

# brand.py --check fails when a page's brand keys differ from
# _data/brand.json; ssg's own quality gate runs inside post-build.py;
# `ssg audit` then checks the final files (WCAG, JSON-LD, CSP/SRI,
# links, metadata, feeds...); check-seo.py checks canonical URLs,
# hreflang, og:url and the sitemap; the published _headers is the
# site's own; and the vendored library release matches its checksums.
build:
	rm -rf public
	python3 scripts/brand.py --check
	ssg build -f ssg.toml -q
	python3 scripts/post-build.py
	python3 scripts/prune-output.py public
	ssg audit -o public -f ssg.toml --skip-network
	python3 scripts/check-seo.py public https://sine-wave-generator.com
	cmp static/_headers public/_headers
	cd static/vendor/sine-wave-generator/0.0.3 && sha256sum -c --quiet SHA256SUMS

serve: build
	python3 -m http.server 8000 --bind 127.0.0.1 --directory public

# The layouts come from the waveform theme in ssg-themes.github.io; CI
# fails when _layouts/ differs from the theme at its pinned commit.
theme-sync:
	@test -d "$(THEME_DIR)/_layouts" || { echo "theme not found at $(THEME_DIR) (set THEME_DIR)"; exit 1; }
	rm -rf _layouts
	cp -R "$(THEME_DIR)/_layouts" _layouts
	@git --no-pager diff --stat -- _layouts

clean:
	rm -rf public .cache
