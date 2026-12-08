---
title: "API reference - Sine Wave Generator"
description: "API reference for Sine Wave Generator: canvas and wave options, methods, easing functions, browser support, framework guides and troubleshooting."
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/docs/api/"
permalink: "https://sine-wave-generator.com/docs/api/"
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
<section class="section" id="api-hero">
<div class="section-header">
<h1>API reference</h1>
<p>Everything you need, nothing you don’t.</p>
</div>
<div class="cta-row">
<a class="cta" href="/getting-started/">Quick start</a>
<a class="btn-secondary" href="/examples/">Examples</a>
</div>
<div class="search-bar">
<label class="visually-hidden" for="api-search">Search API</label>
<input
id="api-search"
class="search-input"
type="search"
placeholder="Search methods and options"
data-search="api"
autocomplete="off"
/>
</div>
</section>
<section class="section alt-section" id="cheat-sheet">
<div class="section-header">
<h2>Cheat sheet</h2>
<p>Quick formulas that map to a visual mood.</p>
</div>
<div class="card">
<table class="cheat-table">
<thead>
<tr>
<th>Effect</th>
<th>Math logic</th>
<th>Visual feeling</th>
</tr>
</thead>
<tbody>
<tr>
<td>Breathe</td>
<td>sin(t) * 0.5 + 0.5</td>
<td>Smooth pulsing (0 to 1)</td>
</tr>
<tr>
<td>Glitch</td>
<td>sin(t) + sin(t * 10) * 0.1</td>
<td>Electric vibration</td>
</tr>
<tr>
<td>Orbit</td>
<td>x: sin(t), y: cos(t)</td>
<td>Perfect circular motion</td>
</tr>
<tr>
<td>Chaos</td>
<td>sin(t + sin(t))</td>
<td>Organic drift</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="section" id="api">
<div class="section-header">
<h2>API reference</h2>
<p>Minimal surface area, designed to stay predictable.</p>
</div>
<div class="card">
<h3>SineWaveGenerator Options</h3>
<table class="cheat-table">
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td><code>string | HTMLCanvasElement</code></td>
<td>required</td>
<td>Canvas element or CSS selector</td>
</tr>
<tr>
<td><code>waves</code></td>
<td><code>Wave[]</code></td>
<td><code>[]</code></td>
<td>Array of wave configuration objects</td>
</tr>
<tr>
<td><code>pixelRatio</code></td>
<td><code>number</code></td>
<td><code>devicePixelRatio</code></td>
<td>Device pixel ratio override</td>
</tr>
<tr>
<td><code>maxPixelRatio</code></td>
<td><code>number</code></td>
<td><code>2</code></td>
<td>Maximum pixel ratio cap for memory/perf</td>
</tr>
<tr>
<td><code>autoResize</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Automatically resize canvas on window resize</td>
</tr>
</tbody>
</table>
</div>
<div class="card space-top">
<h3>Wave Options</h3>
<table class="cheat-table">
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>amplitude</code></td>
<td><code>number</code></td>
<td><code>10</code></td>
<td>Wave height in pixels</td>
</tr>
<tr>
<td><code>wavelength</code></td>
<td><code>number</code></td>
<td><code>100</code></td>
<td>Distance between wave peaks in pixels</td>
</tr>
<tr>
<td><code>segmentLength</code></td>
<td><code>number</code></td>
<td><code>10</code></td>
<td>Rendering segment length (lower = smoother)</td>
</tr>
<tr>
<td><code>phase</code></td>
<td><code>number</code></td>
<td>random</td>
<td>Initial phase offset (radians)</td>
</tr>
<tr>
<td><code>speed</code></td>
<td><code>number</code></td>
<td>random 0.5-1.0</td>
<td>Animation speed multiplier</td>
</tr>
<tr>
<td><code>easing</code></td>
<td><code>function</code></td>
<td><code>Ease.sineInOut</code></td>
<td>Easing function for wave shape</td>
</tr>
<tr>
<td><code>rotate</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>Rotation angle in degrees</td>
</tr>
<tr>
<td><code>strokeStyle</code></td>
<td><code>string | null</code></td>
<td><code>null</code></td>
<td>Custom stroke color (CSS color or CanvasGradient)</td>
</tr>
</tbody>
</table>
</div>
<div class="card space-top">
<h3 id="methods">Methods</h3>
<table class="cheat-table">
<thead>
<tr>
<th>Method</th>
<th>Returns</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>start()</code></td>
<td><code>this</code></td>
<td>
Start the animation loop (uses
<code>requestAnimationFrame</code>)
</td>
</tr>
<tr>
<td><code>stop()</code></td>
<td><code>this</code></td>
<td>Stop the animation loop and unbind events</td>
</tr>
<tr id="resize">
<td><code>resize()</code></td>
<td><code>this</code></td>
<td>Manually trigger canvas resize and gradient rebuild</td>
</tr>
<tr id="addwave">
<td><code>addWave(config)</code></td>
<td><code>this</code></td>
<td>Add a wave dynamically at runtime</td>
</tr>
<tr>
<td><code>removeWave(index)</code></td>
<td><code>this</code></td>
<td>Remove wave by index</td>
</tr>
<tr id="setwaves">
<td><code>setWaves(waves)</code></td>
<td><code>this</code></td>
<td>Replace all waves in a single update</td>
</tr>
<tr id="setqualitypreset">
<td><code>setQualityPreset(preset)</code></td>
<td><code>this</code></td>
<td>
Apply a memory/performance preset: quality, balanced, battery
</td>
</tr>
<tr id="destroy">
<td><code>destroy()</code></td>
<td><code>this</code></td>
<td>Stop animation, unbind events, clear waves</td>
</tr>
</tbody>
</table>
</div>
<div class="card space-top">
<h3>Easing Functions</h3>
<table class="cheat-table">
<thead>
<tr>
<th>Function</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Ease.sineInOut</code></td>
<td>Smooth sine curve (default)</td>
</tr>
<tr>
<td><code>Ease.sineIn</code></td>
<td>Accelerating sine curve</td>
</tr>
<tr>
<td><code>Ease.sineOut</code></td>
<td>Decelerating sine curve</td>
</tr>
<tr>
<td><code>Ease.linear</code></td>
<td>Linear (no easing)</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="section alt-section" id="browser-support">
<div class="section-header">
<h2>Browser support</h2>
<p>Works everywhere the Canvas API is available.</p>
</div>
<div class="card">
<table class="cheat-table">
<thead>
<tr>
<th>Browser</th>
<th>Version</th>
<th>Status</th>
</tr>
</thead>
<tbody>
<tr>
<td>Chrome / Edge</td>
<td>60+</td>
<td>Full support</td>
</tr>
<tr>
<td>Firefox</td>
<td>55+</td>
<td>Full support</td>
</tr>
<tr>
<td>Safari</td>
<td>11+</td>
<td>Full support</td>
</tr>
<tr>
<td>iOS Safari</td>
<td>11+</td>
<td>Full support</td>
</tr>
<tr>
<td>Samsung Internet</td>
<td>8+</td>
<td>Full support</td>
</tr>
</tbody>
</table>
<p class="demo-note">
Requires <code>HTMLCanvasElement.getContext("2d")</code> and
<code>requestAnimationFrame</code>. No WebGL needed.
</p>
</div>
</section>
<section class="section" id="frameworks">
<div class="section-header">
<h2>Framework guides</h2>
<p>Use sine-wave-generator with any UI framework.</p>
</div>
<div class="card-grid">
<div class="card">
<h3>React</h3>
<pre class="code-block" ><code>import { useEffect, useRef } from "react";&#10;&#10;function Wave() {&#10;  const ref = useRef(null);&#10;  useEffect(() =&gt; {&#10;    const gen = new SineWaveGenerator({&#10;      el: ref.current,&#10;      waves: [{ amplitude: 30, wavelength: 140 }],&#10;    });&#10;    gen.start();&#10;    return () =&gt; gen.stop();&#10;  }, []);&#10;  return &lt;canvas ref={ref} /&gt;;&#10;}</code></pre>
</div>
<div class="card">
<h3>Vue 3</h3>
<pre class="code-block"><code>&lt;template&gt;&#10;  &lt;canvas ref="canvas" /&gt;&#10;&lt;/template&gt;&#10;&lt;script setup&gt;&#10;import { ref, onMounted, onUnmounted } from "vue";&#10;const canvas = ref(null);&#10;let gen;&#10;onMounted(() =&gt; {&#10;  gen = new SineWaveGenerator({&#10;    el: canvas.value,&#10;    waves: [{ amplitude: 30, wavelength: 140 }],&#10;  });&#10;  gen.start();&#10;});&#10;onUnmounted(() =&gt; gen?.stop());&#10;&lt;/script&gt;</code></pre>
</div>
<div class="card">
<h3>Angular</h3>
<pre class="code-block"><code>@Component({&#10;  template: `&lt;canvas #wave&gt;&lt;/canvas&gt;`&#10;})&#10;export class WaveComponent implements AfterViewInit, OnDestroy {&#10;  @ViewChild("wave") canvas!: ElementRef;&#10;  private gen?: SineWaveGenerator;&#10;&#10;  ngAfterViewInit() {&#10;    this.gen = new SineWaveGenerator({&#10;      el: this.canvas.nativeElement,&#10;      waves: [{ amplitude: 30, wavelength: 140 }],&#10;    });&#10;    this.gen.start();&#10;  }&#10;  ngOnDestroy() { this.gen?.stop(); }&#10;}</code></pre>
</div>
</div>
</section>
<section class="section alt-section" id="performance">
<div class="section-header">
<h2>Performance</h2>
<p>Tune defaults for smoothness, with knobs for heavy scenes.</p>
</div>
<div class="card-grid">
<div class="card">
<h3>requestAnimationFrame</h3>
<p>
All rendering uses <code>requestAnimationFrame</code> for
battery-efficient 60fps. The loop auto-pauses when the tab is
hidden.
</p>
</div>
<div class="card">
<h3>IntersectionObserver</h3>
<p>
Demos on this page use IntersectionObserver to start animations
only when visible, saving CPU and battery.
</p>
</div>
<div class="card">
<h3>prefers-reduced-motion</h3>
<p>
When <code>prefers-reduced-motion: reduce</code> is active,
animations slow down to respect motion preferences.
</p>
</div>
<div class="card">
<h3>Cap pixel ratio</h3>
<p>
Use <strong>maxPixelRatio</strong> to avoid oversized buffers on
high-DPI screens.
</p>
</div>
<div class="card">
<h3>Increase segment length</h3>
<p>
Larger segments reduce per-frame points while preserving visual
flow.
</p>
</div>
<div class="card">
<h3>Reduce wave count</h3>
<p>
More waves increases draw cost; balance layering with frame
budget.
</p>
</div>
</div>
<p>
<strong>Important:</strong> If you set a high
<code>maxPixelRatio</code>, memory use grows quickly on large
canvases.
</p>
<p>
Memory grows with
<code>(width × height × maxPixelRatio²)</code>. For quick tuning, try
<code>setQualityPreset("quality")</code>,
<code>setQualityPreset("balanced")</code>, or
<code>setQualityPreset("battery")</code>.
</p>
</section>
<section class="section" id="faq">
<div class="section-header">
<h2>Troubleshooting</h2>
<p>Common questions and solutions.</p>
</div>
<div class="card-grid grid-one">
<details class="card faq-item">
<summary>
<strong>Why is my canvas blurry on Retina screens?</strong>
</summary>
<p>
The library handles DPI scaling automatically. If you see blur,
ensure you are <em>not</em> setting <code>width</code>/<code
>height</code
>
attributes on the canvas manually. Let the library manage sizing
via <code>resize()</code>. You can also lower
<code>maxPixelRatio</code> to trade sharpness for performance.
</p>
</details>
<details class="card faq-item">
<summary><strong>Why isn't the wave moving?</strong></summary>
<p>
Make sure you call <code>generator.start()</code> after setup.
Also check that <code>speed</code> is a positive number. If
<code>prefers-reduced-motion</code> is enabled in your OS,
animations will slow down to respect the setting.
</p>
</details>
<details class="card faq-item">
<summary>
<strong
>How do I resize the canvas when the window changes?</strong
>
</summary>
<p>
Set <code>autoResize: true</code> (the default). For containers
that resize independently of the window, call
<code>generator.resize()</code> manually inside a
<code>ResizeObserver</code> callback.
</p>
</details>
<details class="card faq-item">
<summary>
<strong>Can I use this with server-side rendering (SSR)?</strong>
</summary>
<p>
The library requires the DOM and Canvas API. Guard your import
with a <code>typeof window !== "undefined"</code> check or use
dynamic imports in Next.js/Nuxt.
</p>
</details>
<details class="card faq-item">
<summary><strong>Does this library support WebGL?</strong></summary>
<p>
No. The library uses the 2D Canvas API exclusively. This keeps the
bundle small and avoids GPU driver issues. For most wave
visualizations, 2D Canvas provides sufficient performance.
</p>
</details>
</div>
</section>
