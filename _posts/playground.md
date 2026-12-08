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
banner_alt: "Sine Wave Generator logo"
item_pub_date: "Sun, 05 Jul 2026 00:00:00 +0000"
last_build_date: "Sun, 05 Jul 2026 00:00:00 +0000"
robots: "index, follow"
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
<canvas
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
