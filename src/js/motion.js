// Fade-and-slide entrances, plus timed carousels for items with two or more pictures.
(() => {
  const DELAY = 4000; // time each picture stays, in milliseconds

  // Entrances: each kind of element comes from its own direction
  const from = { left: "translateX(-70px)", right: "translateX(70px)", up: "translateY(70px)", zoom: "scale(.85)" };
  const cycle = ["left", "up", "right", "zoom"];
  const waiting = new Map();
  const add = (selector, pick) =>
    document.querySelectorAll(selector).forEach((el, i) => {
      waiting.set(el, { move: from[pick(i)], delay: (i % 4) * 120 });
      el.style.opacity = "0";
      el.style.transform = from[pick(i)];
    });
  add("header", () => "up");
  add(".intro > *", () => "left");
  add(".photo", () => "right");
  add("main h2", () => "left");
  add(".grid > *", i => cycle[i % cycle.length]);
  add(".contact", () => "zoom");

  const EDGE = 80; // pixels from the screen edge where elements start to leave
  // Layout position, ignoring the slide itself so elements don't flicker
  const topOf = el => el.offsetTop + (el.offsetParent ? topOf(el.offsetParent) : 0);

  const update = () =>
    waiting.forEach((item, el) => {
      const top = topOf(el) - scrollY;
      const show = !!el.closest("header") || (top < innerHeight - EDGE && top + el.offsetHeight > EDGE);
      if (show === !!item.shown) return;
      item.shown = show;
      el.animate([show ? { opacity: 1, transform: "none" } : { opacity: 0, transform: item.move }], {
        duration: show ? 900 : 500,
        delay: show ? item.delay : 0,
        easing: show ? "cubic-bezier(.22,.61,.36,1)" : "cubic-bezier(.55,.06,.68,.19)",
        fill: "forwards",
      });
    });

  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  addEventListener("load", update);
  update();

  const preload = (g, n) => {
    const list = JSON.parse(g.dataset.images);
    new Image().src = list[n % list.length].src;
  };
  const viewer = () => document.getElementById("viewer")?.open;

  document.querySelectorAll(".gallery").forEach(g => {
    const next = g.querySelector('[data-step="1"]');
    if (!next) return;
    const img = g.querySelector("img");
    let timer, visible = false;

    const stop = () => clearTimeout(timer);
    const start = () => {
      stop();
      if (!visible) return;
      timer = setTimeout(() => {
        // Wait while someone is looking closely
        if (document.hidden || viewer() || g.querySelector("img").matches(":hover") && matchMedia("(hover: hover)").matches) start();
        else next.click();
      }, DELAY);
    };

    // Runs for the arrows and the timer: slide the new picture in and restart the clock
    g.addEventListener("click", e => {
      if (!e.target.closest("[data-step]")) return;
      queueMicrotask(() => {
        const step = Number(e.target.closest("[data-step]").dataset.step);
        g.style.overflow = "hidden";
        img.animate([{ transform: `translateX(${step * 110}%)` }, { transform: "none" }],
          { duration: 600, easing: "cubic-bezier(.22,.61,.36,1)" });
        preload(g, Number(g.dataset.n) + 1);
        start();
      });
    });

    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) { preload(g, Number(g.dataset.n || 0) + 1); start(); }
      else stop();
    }, { threshold: 0.2 }).observe(g);
  });
})();
