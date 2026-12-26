"use strict";

const gameAnalytics = (() => {
  const counter = 115208502;
  const version = "2026.12.26-shop-winter";
  const enabled = location.origin === "https://skorokhodovma.github.io" &&
    location.pathname.startsWith("/FlappyBird/");
  let mode = null;
  let visibleSince = null;
  let elapsed = 0;

  function send(goal, details = {}) {
    if (!enabled || typeof window.ym !== "function") return;
    try {
      window.ym(counter, "reachGoal", goal, { game_version: version, ...details });
    } catch (error) {
      console.warn("Analytics unavailable", error);
    }
  }

  function pause() {
    if (visibleSince === null) return;
    elapsed += performance.now() - visibleSince;
    visibleSince = null;
  }

  function resume() {
    if (mode && !document.hidden && visibleSince === null) visibleSince = performance.now();
  }

  function finish(reason) {
    if (!mode) return;
    pause();
    send("attempt_end", { game_mode: mode, play_seconds: Math.round(elapsed / 1000), game_result: reason });
    mode = null;
    elapsed = 0;
  }

  function start(nextMode) {
    finish("restart");
    mode = nextMode;
    resume();
    send("attempt_start", { game_mode: mode });
  }

  if (enabled) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = `https://mc.yandex.ru/metrika/tag.js?id=${counter}`;
    document.head.append(tag);
    window.ym(counter, "init", { accurateTrackBounce: true, trackLinks: false, clickmap: false, webvisor: false });
    send("game_open");
    document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
    window.addEventListener("pagehide", () => finish("exit"));
  }

  return { start, finish };
})();
