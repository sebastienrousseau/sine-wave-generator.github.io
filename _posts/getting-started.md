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
banner_alt: "Sine Wave Generator logo"
item_pub_date: "Sun, 05 Jul 2026 00:00:00 +0000"
last_build_date: "Sun, 05 Jul 2026 00:00:00 +0000"
robots: "index, follow"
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
