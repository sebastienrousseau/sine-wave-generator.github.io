// SPDX-License-Identifier: Apache-2.0 OR MIT
// Pause controls and reduced motion for every running wave, loaded after
// the vendored library and demos, which it leaves unchanged.
//
// - A running generator whose demo has no pause button gets one (the
//   React quickstart's three canvases), so no animation runs longer than
//   five seconds without a way to stop it (WCAG 2.2.2).
// - When the visitor asks for reduced motion, each generator stops after
//   its first frame, leaving a still picture and a "Resume animation"
//   button; the demos alone only slow down to a quarter speed.
//
// The library calls applyAudioSync once per frame on the instance, so
// wrapping that prototype method finds every generator that is drawing,
// including ones created before this script ran.
"use strict";
(() => {
  const Generator = window.SineWaveGenerator;
  if (!Generator || typeof Generator.prototype.applyAudioSync !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const seen = new WeakSet();

  const toggleFor = (canvas) => {
    const card = canvas.closest("[data-example], .showcase-card, .gallery-card, .playground-card, .card");
    return card ? card.querySelector('[data-action="toggle-motion"]') : null;
  };

  const addToggle = (gen, canvas) => {
    // React owns its root's children, so the button goes after the root.
    const anchor = canvas.closest('[id$="-root"]') || canvas;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn motion-toggle";
    button.setAttribute("data-action", "toggle-motion");
    let paused = false;
    const render = () => {
      button.textContent = paused ? "Resume animation" : "Pause animation";
      button.setAttribute("aria-pressed", paused ? "true" : "false");
    };
    button.addEventListener("click", () => {
      paused = !paused;
      if (paused) gen.stop();
      else gen.start();
      render();
    });
    render();
    anchor.after(button);
    return button;
  };

  // A generator held on a still frame until the visitor presses Resume.
  // Some demos call start() again on a timer or once the canvas scrolls
  // into view, and one falls back to its own frame loop when start()
  // leaves no frame pending. start() returns early while animationFrameId
  // is set, so a held generator keeps a placeholder id there; a click on
  // its button clears it first (capture phase on the parent), then the
  // demo's own handler resumes it.
  const HELD = -1;

  const hold = (gen, button) => {
    if (button.getAttribute("aria-pressed") !== "true") button.click();
    gen.animationFrameId = HELD;
    const release = (event) => {
      if (event.target !== button) return;
      if (gen.animationFrameId === HELD) gen.animationFrameId = null;
      button.parentElement.removeEventListener("click", release, true);
    };
    button.parentElement.addEventListener("click", release, true);
  };

  const adopt = (gen) => {
    const canvas = gen.el;
    if (!(canvas instanceof HTMLCanvasElement) || !canvas.isConnected) return;
    const button = toggleFor(canvas) || addToggle(gen, canvas);
    // Let the first frame draw, then hold it.
    if (reduce.matches) requestAnimationFrame(() => hold(gen, button));
  };

  const original = Generator.prototype.applyAudioSync;
  Generator.prototype.applyAudioSync = function (...args) {
    if (!seen.has(this)) {
      seen.add(this);
      adopt(this);
    }
    return original.apply(this, args);
  };
})();
