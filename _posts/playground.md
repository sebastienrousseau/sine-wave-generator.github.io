---
title: "Playground - Sine Wave Generator"
description: "Tune waves, tweak presets, and export configs in the Sine Wave Generator playground: amplitude, wavelength, speed, easing and stroke color."
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/playground/"
permalink: "https://sine-wave-generator.com/playground/"
name: "Sine Wave Generator"
short_name: "Sine Wave"
schema: "page"
changefreq: "monthly"
news_publication_date: "2026-07-05"
robots: "index, follow"
brand_name: "Sine Wave Generator"
brand_logo: "https://cloudcdn.pro/clients/sinewavegenerator/v1/logos/sinewavegenerator.svg"
og_type: "website"
img_origin: "https://cloudcdn.pro"
icon_ico: "https://cloudcdn.pro/clients/sinewavegenerator/v1/256x256.ico"
icon_svg: "https://cloudcdn.pro/clients/sinewavegenerator/v1/logos/sinewavegenerator.svg"
touch_icon: "https://cloudcdn.pro/clients/sinewavegenerator/v1/icons/180x180.png"
social_image: "https://cloudcdn.pro/clients/sinewavegenerator/v1/icons/512x512.png"
social_image_alt: "Sine Wave Generator logo"
theme_color_light: "#f8fafc"
theme_color_dark: "#020617"
nav_1_label: "Home"
nav_1_url: "/"
nav_2_label: "Get started"
nav_2_url: "/getting-started/"
nav_3_label: "React"
nav_3_url: "/react-quickstart/"
nav_4_label: "Examples"
nav_4_url: "/examples/"
nav_5_label: "Playground"
nav_5_url: "/playground/"
nav_6_label: "API"
nav_6_url: "/docs/api/"
nav_7_label: "Guides"
nav_7_url: "/guides/"
nav_8_label: "Showcase"
nav_8_url: "/showcase/"
repo_label: "GitHub"
repo_url: "https://github.com/sebastienrousseau/sine-wave-generator"
cta_label: "Get started"
cta_url: "/getting-started/"
foot_1_label: "Get started"
foot_1_url: "/getting-started/"
foot_2_label: "Examples"
foot_2_url: "/examples/"
foot_3_label: "Playground"
foot_3_url: "/playground/"
foot_4_label: "API"
foot_4_url: "/docs/api/"
foot_5_label: "Guides"
foot_5_url: "/guides/"
foot_6_label: "GitHub"
foot_6_url: "https://github.com/sebastienrousseau/sine-wave-generator"
copyright_year: "2026"
copyright_holder: "Sine Wave Generator"
licence_note: "Licensed under Apache-2.0."
home_label: "Home"
app_name: "Sine Wave Generator"
app_description: "A ~3KB gzipped, zero-runtime-dependency JavaScript library for rendering animated sine waves on HTML5 Canvas, with an optional Web Audio API audio-reactivity layer and an optional React hook."
app_version: "0.0.3"
app_download_url: "https://www.npmjs.com/package/@sebastienrousseau/sine-wave-generator"
app_license_url: "https://www.apache.org/licenses/LICENSE-2.0"
script_1: "/vendor/sine-wave-generator/0.0.3/sine-wave-generator.js"
script_3: "/vendor/sine-wave-generator/0.0.3/example.js"
brand_logo_alt: "Sine Wave Generator logo"
script_4: "/js/motion.js"
---
<section class="section" id="playground-hero">
<div class="section-header">
<h1>Playground</h1>
<p>Dial it in. Export it. Ship it.</p>
</div>
<div class="cta-row">
<a class="cta" href="/examples/">Browse examples</a>
<a class="btn-secondary" href="/docs/api/">API reference</a>
</div>
</section>
<section class="section alt-section" id="playground">
<div class="section-header">
<h2>Playground</h2>
<p>Experiment with wave parameters in real time.</p>
</div>
<div class="card playground-card">
<canvas role="img"
class="demo-canvas playground-canvas"
id="playgroundCanvas"
aria-label="Interactive playground"
></canvas>
<div class="controls control-stack playground-controls" data-controls>
<label class="control-group"
><span>Preset</span>
<div class="control-row">
<select aria-label="Preset"
data-control="preset"
class="playground-select"
id="playgroundPreset"
>
<option value="custom">Custom</option>
<option value="ocean">Calm Ocean</option>
<option value="heartbeat">Heartbeat</option>
<option value="highfreq">High Frequency</option>
<option value="stormy">Stormy</option>
</select>
</div></label
>
<label class="control-group"
><span>Wave count</span>
<div class="control-row">
<input aria-label="Wave count"
type="range"
min="1"
max="5"
step="1"
value="2"
data-control="waveCount"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="1"
max="100"
step="1"
value="30"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Wavelength</span>
<div class="control-row">
<input aria-label="Wavelength"
type="range"
min="20"
max="400"
step="5"
value="140"
data-control="wavelength"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Speed</span>
<div class="control-row">
<input aria-label="Speed"
type="range"
min="0.1"
max="3.0"
step="0.1"
value="0.8"
data-control="speed"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Segment length</span>
<div class="control-row">
<input aria-label="Segment length"
type="range"
min="2"
max="50"
step="1"
value="10"
data-control="segmentLength"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Easing</span>
<div class="control-row">
<select aria-label="Easing" data-control="easing" class="playground-select">
<option value="sineInOut">Ease.sineInOut</option>
<option value="sineIn">Ease.sineIn</option>
<option value="sineOut">Ease.sineOut</option>
<option value="linear">Linear</option>
</select>
</div></label
>
<label class="control-group"
><span>Stroke color</span>
<div class="control-row">
<input aria-label="Stroke color"
type="color"
value="#0ea5e9"
data-control="strokeColor"
class="playground-color"
/></div
></label>
</div>
<div class="playground-actions">
<button class="btn" type="button" id="playgroundCopyConfig">
Copy Config
</button>
<button class="btn" type="button" id="playgroundFullscreen">
Fullscreen
</button>
</div>
</div>
</section>
