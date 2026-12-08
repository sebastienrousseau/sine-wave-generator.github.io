---
title: "Get started - Sine Wave Generator"
description: "Install Sine Wave Generator and ship animated canvas waves in minutes. Copy-ready setup patterns and defaults included."
keywords: "sine wave generator install, canvas animation setup, JavaScript canvas waves"
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/getting-started/"
permalink: "https://sine-wave-generator.com/getting-started/"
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
<section class="section" id="get-started">
<div class="section-header">
<h1>Get started</h1>
<p>Install once. Ship motion fast.</p>
</div>
<h3>Installation</h3>
<div class="card-grid">
<div class="card">
<h3>NPM</h3>
<pre class="code-block" ><code>npm install @sebastienrousseau/sine-wave-generator</code></pre>
</div>
<div class="card">
<h3>CDN (unpkg)</h3>
<pre class="code-block" ><code>&lt;script src="https://unpkg.com/@sebastienrousseau/sine-wave-generator"&gt;&lt;/script&gt;</code></pre>
</div>
<div class="card">
<h3>CDN (jsDelivr)</h3>
<pre class="code-block" ><code>&lt;script src="https://cdn.jsdelivr.net/npm/@sebastienrousseau/sine-wave-generator"&gt;&lt;/script&gt;</code></pre>
</div>
</div>
<h3>Quick Start</h3>
<div class="card-grid">
<div class="card">
<h3>Browser (script tag)</h3>
<pre class="code-block" ><code>&lt;canvas id="sine"&gt;&lt;/canvas&gt;&#10;&lt;script src="https://unpkg.com/@sebastienrousseau/sine-wave-generator"&gt;&lt;/script&gt;&#10;&lt;script&gt;&#10;  const generator = new SineWaveGenerator({&#10;    el: "#sine",&#10;    waves: [{ amplitude: 26, wavelength: 120, speed: 0.8 }]&#10;  });&#10;  generator.start();&#10;&lt;/script&gt;</code></pre>
</div>
<div class="card">
<h3>CommonJS / ESM</h3>
<pre class="code-block"><code>const { SineWaveGenerator } = require(&#10;  "@sebastienrousseau/sine-wave-generator"&#10;);&#10;&#10;const generator = new SineWaveGenerator({&#10;  el: document.getElementById("sine"),&#10;  maxPixelRatio: 2,&#10;  waves: [{ amplitude: 26, wavelength: 120, speed: 0.8 }]&#10;});&#10;&#10;generator.start();</code></pre>
</div>
<div class="card">
<h3>React</h3>
<pre class="code-block"><code>import { useSineWaveGenerator } from&#10;  "@sebastienrousseau/sine-wave-generator/use-sine-wave-generator";&#10;&#10;const Wave = () =&gt; {&#10;  const { canvasRef } = useSineWaveGenerator({&#10;    waves: [{ amplitude: 26, wavelength: 120, speed: 0.8 }],&#10;  });&#10;  return &lt;canvas ref={canvasRef} /&gt;;&#10;};</code></pre>
<p>
<a href="/react-quickstart/">See it running live &rarr;</a>
</p>
</div>
</div>
<h3>TypeScript</h3>
<div class="card">
<p>
Types are bundled with the package. Import the interfaces directly:
</p>
<pre class="code-block" ><code>import { SineWaveGenerator, Wave, Ease } from "@sebastienrousseau/sine-wave-generator";&#10;&#10;const gen = new SineWaveGenerator({&#10;  el: "#canvas",&#10;  waves: [{ amplitude: 30, wavelength: 140, speed: 0.8 }],&#10;});&#10;&#10;gen.start();</code></pre>
<p>
The package exports <code>SineWaveGenerator</code>,
<code>Wave</code>, and <code>Ease</code> with full JSDoc annotations
for editor autocompletion.
</p>
</div>
<h3>Minimal reproduction</h3>
<div class="card">
<p>
One self-contained file — no build step, no bundler. Paste it into a
sandbox or a bug report and it just works.
</p>
<pre class="code-block"><code>&lt;!doctype html&gt;&#10;&lt;html&gt;&#10;  &lt;body&gt;&#10;    &lt;canvas id="sine" style="width: 100%; height: 300px"&gt;&lt;/canvas&gt;&#10;    &lt;script src="https://unpkg.com/@sebastienrousseau/sine-wave-generator"&gt;&lt;/script&gt;&#10;    &lt;script&gt;&#10;      const generator = new SineWaveGenerator({&#10;        el: "#sine",&#10;        autoResize: true,&#10;        waves: [{ amplitude: 26, wavelength: 120, speed: 0.8 }],&#10;      });&#10;      generator.start();&#10;    &lt;/script&gt;&#10;  &lt;/body&gt;&#10;&lt;/html&gt;</code></pre>
</div>
</section>
<section class="section alt-section" id="common-patterns">
<div class="section-header">
<h2>Common patterns</h2>
<p>Production‑ready by default.</p>
</div>
<div class="card-grid">
<div class="card">
<h3>Hero background</h3>
<p>Full-bleed canvas with layered waves and low opacity.</p>
<pre class="code-block"><code>const gen = new SineWaveGenerator({&#10;  el: "#hero",&#10;  autoResize: true,&#10;  waves: [&#10;    { amplitude: 16, wavelength: 220, speed: 0.6 },&#10;    { amplitude: 10, wavelength: 160, speed: 0.4 }&#10;  ]&#10;});&#10;&#10;gen.start();</code></pre>
</div>
<div class="card">
<h3>Responsive container</h3>
<p>
<code>autoResize</code> (on by default) already watches the canvas
element itself, not just the window — no manual
<code>ResizeObserver</code> needed.
</p>
<pre class="code-block" ><code>const gen = new SineWaveGenerator({ el: canvas, autoResize: true });&#10;&#10;gen.start();</code></pre>
</div>
<div class="card">
<h3>Pointer interaction</h3>
<p>Bind to pointer move for responsive phase shifts.</p>
<pre class="code-block" ><code>canvas.addEventListener("pointermove", (event) => {&#10;  const y = event.clientY / canvas.clientHeight;&#10;  gen.waves.forEach((wave) => {&#10;    wave.phase = y * Math.PI * 2;&#10;  });&#10;});</code></pre>
</div>
</div>
</section>
