---
title: "Examples - Sine Wave Generator"
description: "Explore curated sine wave demos for backgrounds, UI accents, data visuals, and interactive motion, built with the Sine Wave Generator library."
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/examples/"
permalink: "https://sine-wave-generator.com/examples/"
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
script_2: "/vendor/sine-wave-generator/0.0.3/audio-sync.js"
brand_logo_alt: "Sine Wave Generator logo"
script_4: "/js/motion.js"
---
<section class="section" id="examples-hero">
<div class="section-header">
<h1>Examples</h1>
<p>
Organized by what you're building, not by how it's drawn — find your
use case, copy the demo.
</p>
</div>
<div class="cta-row">
<a class="cta" href="/playground/">Open playground</a>
<a class="btn-secondary" href="/guides/">Learn more</a>
</div>
<div class="search-bar">
<label class="visually-hidden" for="examples-search"
>Search examples</label
>
<input
id="examples-search"
class="search-input"
type="search"
placeholder="Search examples"
data-search="examples"
autocomplete="off"
/>
</div>
</section>
<section class="section alt-section" id="fundamentals">
<div class="section-header">
<h2>Fundamentals</h2>
<p>Core interactions you can remix immediately.</p>
</div>
<div class="card-grid">
<article class="card" data-example="basicWave" id="basicWave">
<h3>Basic wave</h3>
<p>Single wave with default gradient stroke.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasBasic"
aria-label="Basic wave"
></canvas>
</article>
<article class="card" data-example="layeredWaves" id="layeredWaves">
<h3>Layered waves</h3>
<p>Stack multiple waves for depth and parallax.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasMulti"
aria-label="Layered waves"
></canvas>
</article>
<article
class="card"
data-example="pointerReactive"
id="pointerReactive"
>
<h3>Pointer reactive</h3>
<p>Pointer movement shapes amplitude and wavelength.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasPointer"
aria-label="Pointer reactive"
></canvas>
</article>
<article
class="card"
data-example="dynamicManagement"
id="dynamicManagement"
>
<h3>Dynamic management</h3>
<p>Programmatic add/remove of wave layers.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasDynamic"
aria-label="Dynamic waves"
></canvas>
</article>
<article
class="card"
data-example="performanceMode"
id="performanceMode"
>
<h3>Performance mode</h3>
<p>Low-memory settings with pixel-ratio caps.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasPerformance"
aria-label="Performance mode"
></canvas>
</article>
<article class="card" data-example="customEasing" id="customEasing">
<h3>Custom easing</h3>
<p>Swap easing curves for cinematic motion.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasEasing"
aria-label="Custom easing"
></canvas>
</article>
<article class="card" data-example="pauseResume" id="pauseResume">
<h3>Pause and resume</h3>
<p>Explicit control over the render loop.</p>
<canvas role="img"
class="demo-canvas"
id="sineCanvasPause"
aria-label="Pause resume"
></canvas>
<div class="controls">
<button class="btn" type="button" data-action="pause">
Pause
</button>
<button class="btn" type="button" data-action="resume">
Resume
</button>
</div>
</article>
</div>
</section>
<section class="section" id="examples">
<div class="section-header">
<h2>Backgrounds &amp; decorative patterns</h2>
<p>
What you'll reach for behind a hero, a card, or a panel — texture
and motion that doesn't compete with your content.
</p>
</div>
<div class="card-grid">
<article class="card" data-example="pulseMatrix" id="pulseMatrix">
<h3>Pulse matrix</h3>
<p>Grid-based interference with tempo-driven color.</p>
<canvas role="img"
class="demo-canvas"
id="pulseMatrixCanvas"
aria-label="Pulse matrix"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="180"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="4"
max="28"
step="1"
value="16"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="16"
step="1"
value="8"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Grid interference with tempo-driven color&#10;for (let y = 0; y &lt;= rows; y++) {&#10;  for (let x = 0; x &lt;= columns; x++) {&#10;    const value = Math.sin(x * freq + t) * Math.cos(y * freq + t);&#10;    ctx.arc(x * spacingX, y * spacingY, radius * value, 0, TWO_PI);&#10;  }&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="dnaHelix" id="dnaHelix">
<h3>DNA helix</h3>
<p>Two counterphase strands with diagonal drift.</p>
<canvas role="img"
class="demo-canvas"
id="dnaHelixCanvas"
aria-label="DNA helix"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="180"
step="1"
value="84"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="12"
max="80"
step="1"
value="46"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="12"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="30"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Counterphase strands with diagonal drift&#10;for (let y = 0; y &lt;= height; y += 6) {&#10;  const xOffset = Math.sin(y * freq + time) * amplitude;&#10;  ctx.moveTo(centerX + xOffset, y);&#10;  ctx.lineTo(centerX - xOffset, y);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="fluidColumn" id="fluidColumn">
<h3>Fluid column</h3>
<p>Vertical flow with volumetric thickness.</p>
<canvas role="img"
class="demo-canvas"
id="fluidColumnCanvas"
aria-label="Fluid column"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="28"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Vertical flow with volumetric thickness&#10;for (let y = 0; y &lt;= height; y += 6) {&#10;  const offset = Math.sin(y * freq + time + col * 0.6) * amp;&#10;  ctx.lineTo(columnX + offset, y);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="diagonalRain" id="diagonalRain">
<h3>Diagonal rain</h3>
<p>Angled strokes with tempo-locked shimmer.</p>
<canvas role="img"
class="demo-canvas"
id="diagonalRainCanvas"
aria-label="Diagonal rain"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="112"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="6"
max="40"
step="1"
value="20"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="16"
step="1"
value="9"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Angled strokes with tempo-locked shimmer&#10;for (let i = 0; i &lt; count; i++) {&#10;  const drift = Math.sin(time + i * freq) * amplitude;&#10;  ctx.moveTo(baseX + drift, baseY);&#10;  ctx.lineTo(baseX + drift + 24, baseY + 38);&#10;}</code></pre>
</div>
</article>
<article
class="card"
data-example="lissajousOrbit"
id="lissajousOrbit"
>
<h3>Lissajous orbit</h3>
<p>Parametric loops synced to time signature.</p>
<canvas role="img"
class="demo-canvas"
id="lissajousOrbitCanvas"
aria-label="Lissajous orbit"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="50"
max="200"
step="1"
value="110"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="30"
max="100"
step="1"
value="70"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="1"
max="9"
step="1"
value="4"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="90"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Parametric loops synced to time&#10;for (let i = 0; i &lt;= 240; i++) {&#10;  const t = (i / 240) * TWO_PI;&#10;  const x = cx + Math.sin(t * freq + time) * amp;&#10;  const y = cy + Math.sin(t * (freq + 1) + phase) * amp;&#10;}</code></pre>
</div>
</article>
<article
class="card"
data-example="waveformTerrain"
id="waveformTerrain"
>
<h3>Waveform terrain</h3>
<p>Layered horizons with depth-shifted phases.</p>
<canvas role="img"
class="demo-canvas"
id="waveformTerrainCanvas"
aria-label="Waveform terrain"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="72"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="28"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="7"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="20"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Layered horizons with depth-shifted phases&#10;for (let layer = 0; layer &lt; 8; layer++) {&#10;  for (let x = 0; x &lt;= width; x += 6) {&#10;    const y = baseY + Math.sin(x * freq + phase) * amp;&#10;    ctx.lineTo(x, y);&#10;  }&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="radialBloom" id="radialBloom">
<h3>Radial bloom</h3>
<p>Outward pulses that peak on the downbeat.</p>
<canvas role="img"
class="demo-canvas"
id="radialBloomCanvas"
aria-label="Radial bloom"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="50"
max="200"
step="1"
value="120"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="8"
max="40"
step="1"
value="22"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="18"
step="1"
value="9"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Outward pulses on the downbeat&#10;for (let r = 18; r &lt; radiusMax; r += 12) {&#10;  const offset = Math.sin(r * freq + time) * pulse;&#10;  ctx.arc(cx, cy, r + offset, 0, TWO_PI);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="gradientFill" id="gradientFill">
<h3>Gradient fill</h3>
<p>Area under the wave filled with a linear gradient.</p>
<canvas role="img"
class="demo-canvas"
id="gradientFillCanvas"
aria-label="Gradient fill"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="80"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="30"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Area fill with linear gradient&#10;const grad = ctx.createLinearGradient(0, top, 0, height);&#10;for (let x = 0; x &lt;= width; x += 4) {&#10;  ctx.lineTo(x, centerY + Math.sin(x * freq + t) * amp);&#10;}&#10;ctx.fillStyle = grad;&#10;ctx.fill();</code></pre>
</div>
</article>
<article
class="card"
data-example="audioVisualizerSim"
id="audioVisualizerSim"
>
<h3>Audio visualizer</h3>
<p>Simulated volume-driven multi-wave display.</p>
<canvas role="img"
class="demo-canvas"
id="audioVisualizerSimCanvas"
aria-label="Audio visualizer simulation"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Volume</span>
<div class="control-row">
<input aria-label="Volume"
type="range"
min="0"
max="100"
step="1"
value="60"
data-control="volume"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="180"
step="1"
value="120"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="30"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Volume-driven multi-wave display&#10;waveConfigs.forEach((cfg) =&gt; {&#10;  for (let x = 0; x &lt;= width; x += 4) {&#10;    const y = centerY + Math.sin(x * cfg.freq + t * cfg.speed) * amp;&#10;    ctx.lineTo(x, y);&#10;  }&#10;});</code></pre>
</div>
</article>
<article class="card" data-example="verticalWave" id="verticalWave">
<h3>Vertical wave</h3>
<p>Rotated orientation for liquid-rising effects.</p>
<canvas role="img"
class="demo-canvas"
id="verticalWaveCanvas"
aria-label="Vertical wave"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="80"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="30"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Rotated orientation for liquid-rising effects&#10;for (let y = 0; y &lt;= height; y += 4) {&#10;  const x = centerX + Math.sin(y * freq + time) * amp;&#10;  ctx.lineTo(x, y);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="dashArray" id="dashArray">
<h3>Dash array</h3>
<p>Dotted and dashed wave lines via setLineDash.</p>
<canvas role="img"
class="demo-canvas"
id="dashArrayCanvas"
aria-label="Dash array wave"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="90"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="28"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Dotted and dashed wave lines&#10;ctx.setLineDash([12, 6]);&#10;for (let x = 0; x &lt;= width; x += 4) {&#10;  const y = centerY + Math.sin(x * freq + time) * amp;&#10;  ctx.lineTo(x, y);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="variableWidth" id="variableWidth">
<h3>Variable width</h3>
<p>Pulsing line thickness synchronized to tempo.</p>
<canvas role="img"
class="demo-canvas"
id="variableWidthCanvas"
aria-label="Variable width wave"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="26"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="5"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Pulsing line thickness per segment&#10;for (let x = 0; x &lt; width; x += 6) {&#10;  const thickness = 1 + Math.abs(Math.sin(x * 0.01 + t * 2)) * 4;&#10;  ctx.lineWidth = thickness;&#10;  ctx.lineTo(x, centerY + Math.sin(x * freq + t) * amp);&#10;}</code></pre>
</div>
</article>
<article
class="card"
data-example="compositingGlow"
id="compositingGlow"
>
<h3>Compositing glow</h3>
<p>Screen blending for neon glow effects.</p>
<canvas role="img"
class="demo-canvas"
id="compositingGlowCanvas"
aria-label="Compositing glow"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="80"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="30"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Screen blending for neon glow&#10;ctx.globalCompositeOperation = "screen";&#10;colors.forEach((cfg) =&gt; {&#10;  ctx.shadowBlur = 20;&#10;  ctx.lineTo(x, centerY + Math.sin(x * freq + t + cfg.offset) * amp);&#10;});</code></pre>
</div>
</article>
<article class="card" data-example="zenMode" id="zenMode">
<h3>Zen mode</h3>
<p>Ultra-slow motion for maximum smoothness.</p>
<canvas role="img"
class="demo-canvas"
id="zenModeCanvas"
aria-label="Zen mode"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="20"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="4"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Ultra-slow motion sine&#10;for (let x = 0; x &lt;= width; x += 6) {&#10;  const y = centerY + Math.sin(x * freq + time * 0.15) * amp;&#10;  ctx.lineTo(x, y);&#10;}</code></pre>
</div>
</article>
</div>
</section>
<section class="section alt-section" id="motion-lab">
<div class="section-header">
<h2>Motion lab</h2>
<p>
Click, drag, or speak into these — motion that responds to you, not
just to time.
</p>
</div>
<div class="card-grid">
<article class="card" data-example="stringPhysics" id="stringPhysics">
<h3>String physics</h3>
<p>Tap to pluck. Damped amplitude returns to rest.</p>
<canvas role="img"
class="demo-canvas"
id="stringPhysicsCanvas"
aria-label="String physics"
></canvas>
<p class="demo-note">Tip: click the line to excite it.</p>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Tap to pluck, damped amplitude returns to rest&#10;canvas.addEventListener("pointerdown", () =&gt; { state.amplitude = 100; });&#10;state.amplitude *= 0.95; // decay each frame&#10;const y = centerY + Math.sin(x * 0.02 + phase) * state.amplitude * 0.02;</code></pre>
</div>
</article>
<article
class="card"
data-example="audioSpectrogram"
id="audioSpectrogram"
>
<h3>Audio spectrogram</h3>
<p>64 wave forest mapped across bass to treble.</p>
<canvas role="img"
class="demo-canvas"
id="audioSpectrogramCanvas"
aria-label="Audio spectrogram"
></canvas>
<div class="controls">
<button class="btn" type="button" data-action="audio-start">
Enable mic
</button>
<span class="status" data-audio-status>Idle</span>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// 64-band frequency display&#10;analyser.getByteFrequencyData(data);&#10;for (let i = 0; i &lt; 64; i++) {&#10;  const amp = data[i] / 255;&#10;  ctx.moveTo(x, base - amp * height * 0.3);&#10;  ctx.lineTo(x, base + amp * height * 0.3);&#10;}</code></pre>
</div>
</article>
<article
class="card"
data-example="lissajousExplorer"
id="lissajousExplorer"
>
<h3>Lissajous explorer</h3>
<p>Orbit knots with adjustable a:b ratios.</p>
<canvas role="img"
class="demo-canvas"
id="lissajousExplorerCanvas"
aria-label="Lissajous explorer"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="20"
max="120"
step="1"
value="70"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="1"
max="12"
step="1"
value="4"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="60"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Orbit knots with adjustable a:b ratios&#10;for (let i = 0; i &lt;= 320; i++) {&#10;  const t = (i / 320) * TWO_PI;&#10;  const x = cx + ampX * Math.sin(a * t + delta + time);&#10;  const y = cy + ampY * Math.sin(b * t + time);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="feedbackLoop" id="feedbackLoop">
<h3>Feedback loops</h3>
<p>Slow modulator controls a fast carrier.</p>
<canvas role="img"
class="demo-canvas"
id="feedbackLoopCanvas"
aria-label="Feedback loops"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="88"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="60"
step="1"
value="28"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Slow modulator controls a fast carrier&#10;const mod = Math.sin(time * 0.8);&#10;for (let x = 0; x &lt;= width; x += 4) {&#10;  const carrier = Math.sin(x * carrierFreq + time * 1.6);&#10;  const y = centerY + carrier * baseAmp * mod;&#10;}</code></pre>
</div>
</article>
</div>
</section>
<section class="section" id="rhythm-signal">
<div class="section-header">
<h2>Rhythm &amp; signal</h2>
<p>
Biometric, voice, and looping waveforms — the shapes a heartbeat
monitor, a voice message, a listening indicator, an equalizer, or a
seamless loop actually draw.
</p>
</div>
<div class="card-grid">
<article
class="card"
data-example="heartbeatMonitor"
id="heartbeatMonitor"
>
<h3>Heartbeat monitor</h3>
<p>A stylized EKG trace — P wave, QRS spike, T wave, repeat.</p>
<canvas role="img"
class="demo-canvas"
id="heartbeatMonitorCanvas"
aria-label="Heartbeat monitor"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Heart rate (BPM)</span>
<div class="control-row">
<input aria-label="Heart rate (BPM)"
type="range"
min="40"
max="180"
step="1"
value="72"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="8"
max="30"
step="1"
value="18"
data-control="amplitude"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Stylized EKG cycle: P wave, QRS spike, T wave&#10;const beat = ekgWaveform((x / width + time / TWO_PI) % 1);&#10;const y = centerY - beat * amplitude * 3;&#10;ctx.lineTo(x, y);</code></pre>
</div>
</article>
<article class="card" data-example="wavePattern" id="wavePattern">
<h3>Wave pattern</h3>
<p>Three soft, overlapping layers for a calm background texture.</p>
<canvas role="img"
class="demo-canvas"
id="wavePatternCanvas"
aria-label="Wave pattern"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="4"
max="28"
step="1"
value="16"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="16"
step="1"
value="8"
data-control="frequency"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Three overlapping layers, each with its own hue and offset&#10;layers.forEach((layer, i) =&gt; {&#10;  const y = centerY + Math.sin(x * freq + time + layer.offset) * amplitude;&#10;  ctx.strokeStyle = `hsla(${layer.hue}deg 70% 65% / ${layer.alpha})`;&#10;});</code></pre>
</div>
</article>
<article class="card" data-example="voiceLineWave" id="voiceLineWave">
<h3>Voice line wave</h3>
<p>
A voice-message-style bar waveform, driven by a speech envelope.
</p>
<canvas role="img"
class="demo-canvas"
id="voiceLineWaveCanvas"
aria-label="Voice line wave"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="180"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="10"
max="40"
step="1"
value="24"
data-control="amplitude"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Bar height from a speech-like envelope, with occasional pauses&#10;const envelope = Math.sin(t) * 0.5 + Math.sin(t * 2.3) * 0.3 + Math.sin(t * 0.6) * 0.4;&#10;const gate = Math.max(0.08, (Math.sin(t * 0.2) + 1) * 0.5);&#10;const barHeight = Math.abs(envelope) * amplitude * gate;</code></pre>
</div>
</article>
<article class="card" data-example="searchMicWave" id="searchMicWave">
<h3>Search mic wave</h3>
<p>
Pulsing rings around a mic dot, live from
<code>AudioSync</code>.
</p>
<canvas role="img"
class="demo-canvas"
id="searchMicWaveCanvas"
aria-label="Search mic wave"
></canvas>
<div class="controls">
<button class="btn" type="button" data-action="mic-start">
Start listening
</button>
<span class="status" data-mic-status>Idle</span>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Ring radius pulses with live mic energy&#10;const audioSync = new AudioSync();&#10;audioSync.connect(micStream);&#10;const energy = audioSync.getMetrics().energy;&#10;const radius = baseRadius + smoothedEnergy * 32;</code></pre>
</div>
</article>
<article
class="card"
data-example="audioVoiceWave"
id="audioVoiceWave"
>
<h3>Audio voice wave</h3>
<p>A multi-band equalizer-style spectrum visualizer.</p>
<canvas role="img"
class="demo-canvas"
id="audioVoiceWaveCanvas"
aria-label="Audio voice wave"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="180"
step="1"
value="96"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="4"
max="20"
step="1"
value="10"
data-control="amplitude"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// 24 independent bands, each with its own phase offset&#10;for (let i = 0; i &lt; bands; i++) {&#10;  const level = (Math.sin(t) * 0.5 + Math.sin(t * 1.7 + i) * 0.3 + 1) * 0.5;&#10;  ctx.fillRect(x, baseline - barHeight, barWidth * 0.7, barHeight);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="waveLoop" id="waveLoop">
<h3>Wave loop</h3>
<p>A closed, continuously wobbling ribbon — no start, no end.</p>
<canvas role="img"
class="demo-canvas"
id="waveLoopCanvas"
aria-label="Wave loop"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="4"
max="24"
step="1"
value="14"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Lobes</span>
<div class="control-row">
<input aria-label="Lobes"
type="range"
min="2"
max="16"
step="1"
value="6"
data-control="frequency"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Closed loop with a sine-modulated radius&#10;for (let i = 0; i &lt;= points; i++) {&#10;  const angle = (i / points) * TWO_PI;&#10;  const radius = baseRadius + Math.sin(angle * lobes + time) * amplitude;&#10;  ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);&#10;}&#10;ctx.closePath();</code></pre>
</div>
</article>
<article class="card" data-example="voiceRecorder" id="voiceRecorder">
<h3>Voice recorder</h3>
<p>
Record your voice, watch the live waveform, then play it back.
</p>
<canvas role="img"
class="demo-canvas"
id="voiceRecorderCanvas"
aria-label="Voice recorder"
></canvas>
<div class="controls">
<button class="btn" type="button" data-action="record-toggle">
Start recording
</button>
<span class="status" data-record-status>Idle</span>
</div>
<audio class="playback"
data-playback
controls
hidden
></audio>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Live waveform while recording, then play the captured clip back&#10;const audioSync = new AudioSync();&#10;audioSync.connect(micStream);&#10;generator.syncToAudio(audioSync, { amplitude: { source: "energy", intensity: 1.5 } });&#10;const recorder = new MediaRecorder(micStream);&#10;recorder.ondataavailable = (e) =&gt; chunks.push(e.data);&#10;recorder.onstop = () =&gt; { audioEl.src = URL.createObjectURL(new Blob(chunks)); };</code></pre>
</div>
</article>
<article class="card" data-example="waveMixer" id="waveMixer">
<h3>Wave mixer</h3>
<p>A DJ-style crossfade between two independent waves.</p>
<canvas role="img"
class="demo-canvas"
id="waveMixerCanvas"
aria-label="Wave mixer"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Track A volume</span>
<div class="control-row">
<input aria-label="Track A volume"
type="range"
min="0"
max="100"
step="1"
value="80"
data-control="volumeA"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Track B volume</span>
<div class="control-row">
<input aria-label="Track B volume"
type="range"
min="0"
max="100"
step="1"
value="80"
data-control="volumeB"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Crossfade (A &rarr; B)</span>
<div class="control-row">
<input aria-label="Crossfade (A &rarr; B)"
type="range"
min="0"
max="100"
step="1"
value="50"
data-control="crossfade"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Two waves, each scaled by its own volume and the crossfade blend&#10;const ampA = 26 * volumeA * (1 - crossfade);&#10;const ampB = 26 * volumeB * crossfade;&#10;ctx.lineTo(x, centerY + Math.sin(percent * TWO_PI * 2 + time) * ampA);&#10;ctx.lineTo(x, centerY + Math.sin(percent * TWO_PI * 3 + time * 1.3) * ampB);</code></pre>
</div>
</article>
</div>
</section>
<section class="section alt-section" id="accessibility-theming">
<div class="section-header">
<h2>Accessibility &amp; theming</h2>
<p>
Two features that are on by default but easy to miss — see them
actually change the animation, not just read about them.
</p>
</div>
<div class="card-grid">
<article
class="card"
data-example="reducedMotionDemo"
id="reducedMotionDemo"
>
<h3>Reduced motion aware</h3>
<p>
Toggle to preview how visitors with
<code>prefers-reduced-motion</code> see this animation.
</p>
<canvas role="img"
class="demo-canvas"
id="reducedMotionDemoCanvas"
aria-label="Reduced motion aware"
></canvas>
<div class="controls">
<button
class="btn"
type="button"
data-action="toggle-reduced-motion"
aria-pressed="false"
>
Simulate reduced motion
</button>
<span class="status" data-reduced-motion-status>Idle</span>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Honored automatically — this just previews the effect on demand&#10;const generator = new SineWaveGenerator({ el: canvas });&#10;// generator.prefersReducedMotion is auto-detected from the OS;&#10;// toggling it here simulates that state for this preview.&#10;generator.prefersReducedMotion = true;</code></pre>
</div>
</article>
<article
class="card"
data-example="colorSchemeDemo"
id="colorSchemeDemo"
>
<h3>Adaptive light/dark gradient</h3>
<p>
The built-in gradient repaints for light or dark — no rebuild.
</p>
<canvas role="img"
class="demo-canvas"
id="colorSchemeDemoCanvas"
aria-label="Adaptive light/dark gradient"
></canvas>
<div class="controls">
<button
class="btn"
type="button"
data-action="toggle-color-scheme"
>
Switch to dark
</button>
<span class="status" data-color-scheme-status>Idle</span>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// "auto" follows prefers-color-scheme live by default&#10;const generator = new SineWaveGenerator({ el: canvas, colorScheme: "auto" });&#10;// Force a palette instead of following the system preference:&#10;generator.colorScheme = "dark";&#10;generator.resize();</code></pre>
</div>
</article>
</div>
</section>
<section class="section" id="lab">
<div class="section-header">
<h2>Hero background presets</h2>
<p>
Four ready-to-copy scenes — pick one, drop it behind your header,
done.
</p>
</div>
<div class="card-grid">
<article class="card" data-example="labOcean" id="labOcean">
<h3>The Ocean</h3>
<p>Horizontal layering with slow tides.</p>
<canvas role="img"
class="demo-canvas"
id="labOceanCanvas"
aria-label="The Ocean"
></canvas>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Horizontal layering with slow tides&#10;// Uses drawWaveformTerrain with 8 depth layers</code></pre>
</div>
</article>
<article class="card" data-example="labHelix" id="labHelix">
<h3>The Helix</h3>
<p>Vertical strands with parallax depth.</p>
<canvas role="img"
class="demo-canvas"
id="labHelixCanvas"
aria-label="The Helix"
></canvas>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Vertical strands with parallax depth&#10;// Uses drawDNAHelix with counterphase strands</code></pre>
</div>
</article>
<article class="card" data-example="labPulse" id="labPulse">
<h3>The Pulse</h3>
<p>BPM-reactive ripples with color sync.</p>
<canvas role="img"
class="demo-canvas"
id="labPulseCanvas"
aria-label="The Pulse"
></canvas>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// BPM-reactive ripples with color sync&#10;// Uses drawRadialBloom with downbeat emphasis</code></pre>
</div>
</article>
<article class="card" data-example="labOrbit" id="labOrbit">
<h3>The Orbit</h3>
<p>Lissajous curves with orbital drift.</p>
<canvas role="img"
class="demo-canvas"
id="labOrbitCanvas"
aria-label="The Orbit"
></canvas>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Lissajous curves with orbital drift&#10;// Uses drawLissajousOrbit with phase shift</code></pre>
</div>
</article>
</div>
</section>
<section class="section alt-section" id="advanced-modes">
<div class="section-header">
<h2>Generative &amp; experimental art</h2>
<p>
For when you want something that feels alive, not just animated.
</p>
</div>
<div class="card-grid">
<article
class="card"
data-example="moireInterference"
id="moireInterference"
>
<h3>Interference grid</h3>
<p>Two angled lattices creating moire shimmer.</p>
<canvas role="img"
class="demo-canvas"
id="moireInterferenceCanvas"
aria-label="Interference grid"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="90"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="2"
max="20"
step="1"
value="10"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="16"
step="1"
value="8"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Two angled lattices creating shimmer&#10;const drawGrid = (rotation) =&gt; {&#10;  ctx.rotate(rotation);&#10;  for (let x = -max; x &lt;= width + max; x += spacing) {&#10;    ctx.moveTo(x, -max);&#10;    ctx.lineTo(x, height + max);&#10;  }&#10;};</code></pre>
</div>
</article>
<article
class="card"
data-example="kineticTypography"
id="kineticTypography"
>
<h3>Kinetic typography</h3>
<p>Letterforms that breathe with the beat.</p>
<canvas role="img"
class="demo-canvas"
id="kineticTypographyCanvas"
aria-label="Kinetic typography"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="60"
max="180"
step="1"
value="104"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="6"
max="30"
step="1"
value="16"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="1"
max="10"
step="1"
value="4"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="10"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Letterforms that breathe with the beat&#10;"SINE WAVE".split("").forEach((char, i) =&gt; {&#10;  const wave = Math.sin(time + i * freq) * amplitude;&#10;  ctx.fillText(char, cx + i * 18, cy + wave);&#10;});</code></pre>
</div>
</article>
<article class="card" data-example="dampedSine" id="dampedSine">
<h3>Damped sine</h3>
<p>Organic motion with exponential decay.</p>
<canvas role="img"
class="demo-canvas"
id="dampedSineCanvas"
aria-label="Damped sine"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="40"
max="160"
step="1"
value="78"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="8"
max="40"
step="1"
value="24"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="1"
max="10"
step="1"
value="5"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block"><code>// Exponential decay envelope&#10;const envelope = Math.exp(-3.2 * progress);&#10;for (let x = 0; x &lt;= width; x += 4) {&#10;  const y = centerY + Math.sin(x * freq + time) * amp * envelope;&#10;  ctx.lineTo(x, y);&#10;}</code></pre>
</div>
</article>
<article class="card" data-example="recursiveSine" id="recursiveSine">
<h3>Recursive sine</h3>
<p>Nested oscillators for organic drift.</p>
<canvas role="img"
class="demo-canvas"
id="recursiveSineCanvas"
aria-label="Recursive sine"
></canvas>
<div class="controls control-stack" data-controls>
<label class="control-group"
><span>Tempo (BPM)</span>
<div class="control-row">
<input aria-label="Tempo (BPM)"
type="range"
min="50"
max="180"
step="1"
value="112"
data-control="bpm"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Amplitude</span>
<div class="control-row">
<input aria-label="Amplitude"
type="range"
min="6"
max="40"
step="1"
value="20"
data-control="amplitude"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Frequency</span>
<div class="control-row">
<input aria-label="Frequency"
type="range"
min="2"
max="14"
step="1"
value="7"
data-control="frequency"
/><span data-value></span></div
></label>
<label class="control-group"
><span>Phase shift</span>
<div class="control-row">
<input aria-label="Phase shift"
type="range"
min="0"
max="360"
step="5"
value="0"
data-control="phase"
/><span data-value></span></div
></label>
</div>
<button class="btn view-code-toggle" type="button">
View Code
</button>
<div class="code-reveal">
<pre class="code-block" ><code>// Nested oscillators for organic drift&#10;for (let x = 0; x &lt;= width; x += 4) {&#10;  const nested = Math.sin(time + x * baseFreq * 0.4) * 0.6 + 1;&#10;  const y = centerY + Math.sin(x * (freq + mod * nested) + time) * amp;&#10;  ctx.lineTo(x, y);&#10;}</code></pre>
</div>
</article>
</div>
</section>
