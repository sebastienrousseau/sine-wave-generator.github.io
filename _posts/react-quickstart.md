---
title: "React quickstart - Sine Wave Generator"
description: "A live, running React demo built entirely on useSineWaveGenerator — no JSX build step required to read the source."
keywords: "sine wave generator react, useSineWaveGenerator hook, react canvas animation"
author: "Sebastien Rousseau"
date: "2026-07-05"
layout: "page"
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
script_2: "/vendor/sine-wave-generator/0.0.3/reactQuickstart.js"
brand_logo_alt: "Sine Wave Generator logo"
script_4: "/js/motion.js"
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
<h2 class="space-top-lg">Two more common patterns</h2>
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
