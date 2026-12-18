// Keep Luge's reveal styles, but never leave visibility waiting on its scroll
// lifecycle. Only start an effect when its target actually enters the viewport.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let observer: IntersectionObserver | undefined;

function initReveals() {
  observer?.disconnect();
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  observer = new IntersectionObserver((entries, current) => {
    if (current !== observer || reducedMotion.matches) return;
    const layers: Element[] = [];
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      current.unobserve(target);
      const group = target.parentElement?.matches("[data-lg-reveal-stagger]")
        ? target.parentElement
        : null;
      const effect =
        target.getAttribute("data-lg-reveal") ||
        group?.getAttribute("data-lg-reveal");
      const delay =
        Number(
          target.getAttribute("data-lg-reveal-delay") ??
            group?.getAttribute("data-lg-reveal-delay"),
        ) || 0;
      const stagger =
        Number(group?.getAttribute("data-lg-reveal-stagger")) || 0;
      const index = group ? Array.from(group.children).indexOf(target) : 0;
      const wait = Math.min(800, (delay + index * stagger) * 1000);

      if (effect?.startsWith("layer-")) {
        (target as HTMLElement).style.setProperty(
          "--reveal-delay",
          `${wait}ms`,
        );
        target.classList.add("lg-reveal", "lg-reveal--" + effect);
        layers.push(target);
      } else if (typeof target.animate === "function") {
        target.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 300,
          delay: wait,
          fill: "backwards",
        });
      }
    }

    // Commit the starting clip for the whole batch, then apply the final
    // state synchronously so no timer or cancelled frame can strand a layer.
    if (layers.length) {
      void document.body.offsetWidth;
      for (const layer of layers) layer.classList.add("is-in");
    }
  });

  for (const element of document.querySelectorAll("[data-lg-reveal]")) {
    if (element.hasAttribute("data-lg-reveal-stagger")) {
      for (const child of element.children) observer.observe(child);
    } else {
      observer.observe(element);
    }
  }
}

document.addEventListener("astro:page-load", initReveals);
document.addEventListener("astro:before-swap", () => {
  observer?.disconnect();
  observer = undefined;
});
