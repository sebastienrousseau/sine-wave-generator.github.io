---
title: "React quickstart - Sine Wave Generator"
description: "A live, running React demo built entirely on useSineWaveGenerator — no JSX build step required to read the source."
keywords: "sine wave generator react, useSineWaveGenerator hook, react canvas animation"
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "react"
language: "en"
hreflang: "en"
locale: "en_US"
url: "https://sine-wave-generator.com/react-quickstart/"
permalink: "https://sine-wave-generator.com/react-quickstart/"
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
<section class="section" id="react-quickstart">
<div class="section-header">
<h1>React quickstart</h1>
<p>
The canvas below is a real, running React component — not a
screenshot — built entirely on <code>useSineWaveGenerator</code>.
</p>
</div>
<div class="card">
<div id="react-quickstart-root"></div>
</div>
<h3>The component</h3>
<div class="card">
<p>
No JSX build step required to read this — the live demo above is
compiled from exactly this file, using
<code>React.createElement</code> directly.
</p>
<pre class="code-block"><code>import React from "react";&#10;import { createRoot } from "react-dom/client";&#10;import { useSineWaveGenerator } from "@sebastienrousseau/sine-wave-generator/use-sine-wave-generator";&#10;&#10;const SineWaveDemo = () =&gt; {&#10;  const { canvasRef } = useSineWaveGenerator({&#10;    waves: [&#10;      { amplitude: 22, wavelength: 140, speed: 0.05 },&#10;      { amplitude: 14, wavelength: 100, speed: 0.06, strokeStyle: "rgba(168, 85, 247, 0.5)" },&#10;    ],&#10;  });&#10;  return &lt;canvas ref={canvasRef} style={{ width: "100%", height: "220px" }} /&gt;;&#10;};&#10;&#10;createRoot(document.getElementById("root")).render(&lt;SineWaveDemo /&gt;);</code></pre>
</div>
<h3>Install</h3>
<div class="card">
<pre class="code-block" ><code>npm install @sebastienrousseau/sine-wave-generator react</code></pre>
<p>
<code>react</code> is an optional peer dependency — it's only
required if you import <code>use-sine-wave-generator</code>. The
rest of the package works with zero dependencies in any framework,
or none at all.
</p>
</div>
<h3>The hook's API</h3>
<div class="card">
<p>
<code>useSineWaveGenerator(options)</code> creates the generator on
mount and destroys it on unmount, returning two refs:
</p>
<pre class="code-block" ><code>const { canvasRef, generatorRef } = useSineWaveGenerator({&#10;  waves: [{ amplitude: 26, wavelength: 120, speed: 0.8 }],&#10;});&#10;&#10;// canvasRef  — attach to your &lt;canvas&gt;&#10;// generatorRef.current — the live SineWaveGenerator instance;&#10;//   call .addWave(), .syncToAudio(), .setQuality(), etc. imperatively</code></pre>
</div>
<h2 class="swg-mt-48">Two more common patterns</h2>
<p>
The hook is the same every time: only the options and what you do with
<code>generatorRef</code> change.
</p>
<h3>Hero background</h3>
<div class="card">
<div id="react-hero-root"></div>
</div>
<div class="card">
<pre class="code-block"><code>const HeroBackground = () =&gt; {&#10;  const { canvasRef } = useSineWaveGenerator({&#10;    autoResize: true,&#10;    waves: [&#10;      { amplitude: 16, wavelength: 220, speed: 0.06, strokeStyle: "rgba(94, 234, 212, 0.35)" },&#10;      { amplitude: 10, wavelength: 160, speed: 0.04, strokeStyle: "rgba(168, 85, 247, 0.25)" },&#10;    ],&#10;  });&#10;  return &lt;canvas ref={canvasRef} style={{ width: "100%", height: "160px" }} /&gt;;&#10;};</code></pre>
</div>
<h3>Audio-reactive (microphone)</h3>
<div class="card">
<div id="react-audio-root"></div>
</div>
<div class="card">
<p>
This is where <code>generatorRef</code> earns its keep: the hook
only creates the generator once, so anything audio-driven is wired
up imperatively through the ref, on your own event (a button click,
not mount):
</p>
<pre class="code-block"><code>const AudioReactive = () =&gt; {&#10;  const { canvasRef, generatorRef } = useSineWaveGenerator({&#10;    waves: [{ amplitude: 10, wavelength: 140, speed: 0.03 }],&#10;  });&#10;&#10;  const startListening = async () =&gt; {&#10;    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });&#10;    const audioSync = new AudioSync();&#10;    audioSync.connect(stream);&#10;    generatorRef.current.syncToAudio(audioSync, {&#10;      amplitude: { source: "energy", intensity: 2 },&#10;    });&#10;  };&#10;&#10;  return (&#10;    &lt;&gt;&#10;      &lt;canvas ref={canvasRef} style={{ width: "100%", height: "160px" }} /&gt;&#10;      &lt;button onClick={startListening}&gt;Start listening&lt;/button&gt;&#10;    &lt;/&gt;&#10;  );&#10;};</code></pre>
</div>
</section>
