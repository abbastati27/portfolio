// The opening: the logo appears in the middle, then flies to the top bar. The movement itself is in styles.css.
// It plays every time the site is opened or refreshed. It is left out when someone switches language, goes back,
// follows a link straight to a section, or has turned motion off.
(() => {
  const page = document.documentElement;
  const how = performance.getEntriesByType("navigation")[0]?.type;
  const inside = document.referrer.startsWith(location.origin + "/portfolio/");
  if (how !== "reload" && (how === "back_forward" || inside || location.hash)) return;
  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  page.classList.add("intro");
  // Opened in a background tab: wait until someone looks at it.
  if (document.hidden) {
    page.classList.add("hold");
    document.addEventListener("visibilitychange", () => page.classList.remove("hold"), { once: true });
  }
  const over = new AbortController();
  // A click, a key or scrolling hurries it to the end.
  const hurry = () => {
    page.classList.remove("hold");
    for (const a of document.getAnimations()) if (a.timeline === document.timeline && a.effect.target.closest(".top, .hero")) a.playbackRate = 5;
  };
  for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) addEventListener(type, hurry, { passive: true, signal: over.signal });
  // The second number is the last thing to appear.
  addEventListener("animationend", (e) => {
    if (!e.target.matches(".proof li:last-child")) return;
    page.classList.remove("intro");
    over.abort();
  }, { signal: over.signal });
})();
