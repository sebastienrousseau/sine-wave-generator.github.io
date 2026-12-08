---
title: "Guides - Sine Wave Generator"
description: "Short guides for hero backgrounds, scroll-reactive waves, audio-driven visuals, and performance tuning with the Sine Wave Generator library."
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/guides/"
permalink: "https://sine-wave-generator.com/guides/"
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
<section class="section" id="guides-hero">
<div class="section-header">
<h1>Guides</h1>
<p>Short, focused recipes. Built for shipping.</p>
</div>
</section>
<section class="section alt-section" id="guides">
<div class="card-grid">
<article class="card">
<h3>Hero background</h3>
<p>Build a subtle, layered hero backdrop that stays performant.</p>
<a class="btn-secondary" href="/guides/#hero-background"
>Learn more</a
>
</article>
<article class="card">
<h3>Scroll-reactive parallax</h3>
<p>Tie wave amplitude and wavelength to scroll position.</p>
<a class="btn-secondary" href="/guides/#scroll-reactive"
>Learn more</a
>
</article>
<article class="card">
<h3>Audio-driven waves</h3>
<p>Use WebAudio input to drive intensity and color.</p>
<a class="btn-secondary" href="/guides/#audio-driven">Learn more</a>
</article>
<article class="card">
<h3>Quality presets</h3>
<p>
Balance memory and clarity for battery, balanced, and quality
modes.
</p>
<a class="btn-secondary" href="/guides/#quality-presets"
>Learn more</a
>
</article>
</div>
</section>
<section class="section" id="hero-background">
<div class="section-header">
<h2>Hero background</h2>
<p>Atmosphere, not distraction.</p>
</div>
<div class="guide-layout">
<div class="guide-demo" data-example="heroBackgroundGuide">
<canvas role="img"
class="demo-canvas"
aria-label="Hero background demo"
></canvas>
<pre class="code-block"><code>const gen = new SineWaveGenerator({&#10;  el: "#hero",&#10;  autoResize: true,&#10;  waves: [&#10;    { amplitude: 16, wavelength: 220, speed: 0.6 },&#10;    { amplitude: 10, wavelength: 160, speed: 0.4 }&#10;  ]&#10;});&#10;&#10;gen.start();</code></pre>
</div>
<div class="card">
<h3>Purpose</h3>
<p>
Give the page depth and calm motion without competing with copy.
</p>
<h3>Why it works</h3>
<p>
Two slow waves create parallax at low contrast. The eye reads the
motion as atmosphere, not content.
</p>
<h3>How to apply</h3>
<ul>
<li>Keep amplitude under 20px to avoid stealing attention.</li>
<li>Use two wavelengths for depth (e.g., 220 + 160).</li>
<li>Lower stroke opacity to 0.15–0.4 for softness.</li>
<li>Set <code>autoResize: true</code> for responsive headers.</li>
</ul>
<a class="btn-secondary" href="/docs/api/#addwave">Learn more</a>
</div>
</div>
</section>
<section class="section alt-section" id="scroll-reactive">
<div class="section-header">
<h2>Scroll-reactive parallax</h2>
<p>Motion that tracks progress.</p>
</div>
<div class="guide-layout">
<div class="guide-demo" data-example="scrollReactive">
<canvas role="img"
class="demo-canvas"
aria-label="Scroll reactive demo"
></canvas>
<pre class="code-block" ><code>window.addEventListener("scroll", () => {&#10;  const progress = scrollY / (docHeight - innerHeight);&#10;  wave.amplitude = 10 + 30 * progress;&#10;  wave.wavelength = 140 + 240 * (1 - progress);&#10;});</code></pre>
</div>
<div class="card">
<h3>Purpose</h3>
<p>Let users “feel” progression without extra UI.</p>
<h3>Why it works</h3>
<p>
Amplitude increases while wavelength tightens, so the motion
intensifies naturally as users move through the page.
</p>
<h3>How to apply</h3>
<ul>
<li>Throttle updates with <code>requestAnimationFrame</code>.</li>
<li>Clamp progress to 0–1 for stable motion.</li>
<li>Use a reduced-motion fallback (slow or pause).</li>
</ul>
<a class="btn-secondary" href="/docs/api/#resize">Learn more</a>
</div>
</div>
</section>
<section class="section" id="audio-driven">
<div class="section-header">
<h2>Audio-driven waves</h2>
<p>Sound in, motion out.</p>
</div>
<div class="guide-layout">
<div class="guide-demo" data-example="audioSpectrogram">
<canvas role="img" class="demo-canvas" aria-label="Audio spectrogram"></canvas>
<div class="controls">
<button class="btn" type="button" data-action="audio-start">
Start microphone
</button>
<span data-audio-status>Idle</span>
</div>
<pre class="code-block" ><code>const analyser = audioCtx.createAnalyser();&#10;analyser.fftSize = 128;&#10;// Map frequency bins to wave intensity.</code></pre>
</div>
<div class="card">
<h3>Purpose</h3>
<p>Turn audio energy into visual rhythm.</p>
<h3>Why it works</h3>
<p>
The analyser hands you a fresh energy reading many times a second
— steady enough that the wave doesn't jitter, fast enough that it
still feels live.
</p>
<h3>How to apply</h3>
<ul>
<li>Start audio on a user gesture to satisfy mobile policies.</li>
<li>Normalize 0–255 data into 0–1 amplitudes.</li>
<li>Use light smoothing for natural motion.</li>
</ul>
<a class="btn-secondary" href="/docs/api/#methods">Learn more</a>
</div>
</div>
</section>
<section class="section alt-section" id="quality-presets">
<div class="section-header">
<h2>Quality presets</h2>
<p>Fidelity when you want it. Battery when you need it.</p>
</div>
<div class="guide-layout">
<div class="guide-demo" data-example="qualityPresets">
<canvas role="img"
class="demo-canvas"
aria-label="Quality presets demo"
></canvas>
<div class="quality-buttons">
<button class="btn-secondary is-active" data-quality="balanced">
Balanced
</button>
<button class="btn-secondary" data-quality="quality">
Quality
</button>
<button class="btn-secondary" data-quality="battery">
Battery
</button>
</div>
<div class="quality-status" data-quality-status>
Quality preset: balanced
</div>
<pre class="code-block"><code>gen.setQualityPreset("balanced");&#10;gen.setQualityPreset("quality");&#10;gen.setQualityPreset("battery");</code></pre>
</div>
<div class="card">
<h3>Purpose</h3>
<p>Keep visuals consistent across devices with one switch.</p>
<h3>Why it works</h3>
<p>
Pixel ratio is the single biggest lever on canvas cost — it sets
how many actual pixels get redrawn every frame, not just how many
you see on screen.
</p>
<h3>How to apply</h3>
<ul>
<li>Use <code>balanced</code> as the default.</li>
<li>Switch to <code>battery</code> on mobile or low power.</li>
<li>Offer <code>quality</code> for hero moments.</li>
</ul>
<a class="btn-secondary" href="/docs/api/#setqualitypreset"
>Learn more</a
>
</div>
</div>
</section>
<section class="section" id="responsive-resize">
<div class="section-header">
<h2>Responsive resize</h2>
<p>Stays sharp when its container changes, not just the window.</p>
</div>
<div class="guide-layout">
<div class="guide-demo" data-example="responsiveResize">
<canvas role="img"
class="demo-canvas"
aria-label="Responsive resize demo"
></canvas>
<pre class="code-block" ><code>const gen = new SineWaveGenerator({ el: canvas, autoResize: true });&#10;&#10;gen.start();&#10;// No manual ResizeObserver needed — autoResize already watches&#10;// the canvas element itself, not just the window.</code></pre>
</div>
<div class="card">
<h3>Purpose</h3>
<p>Keep the canvas crisp in layouts that resize independently.</p>
<h3>Why it works</h3>
<p>
<code>autoResize</code> observes the canvas element's own box size
via <code>ResizeObserver</code>, in addition to the window
<code>resize</code> event, catching layout-driven changes a window
listener alone would miss.
</p>
<h3>How to apply</h3>
<ul>
<li>Leave <code>autoResize</code> on (the default).</li>
<li>
Cap <code>maxPixelRatio</code> on high-DPI displays to control
memory.
</li>
<li>Delete any manual resize wiring you may already have.</li>
</ul>
<a class="btn-secondary" href="/docs/api/#resize">Learn more</a>
</div>
</div>
</section>
