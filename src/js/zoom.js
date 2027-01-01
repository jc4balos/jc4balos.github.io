// Click a picture to open it. Click again or use the buttons to zoom; drag or scroll to move.
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    main img:not(.icon){cursor:zoom-in}
    #viewer{width:100vw;height:100dvh;max-width:none;max-height:none;border:0;padding:0;background:rgba(0,0,0,.94);color:#fff}
    #viewer[open]{display:flex;flex-direction:column}
    #viewer .bar{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center;padding:.8rem}
    #viewer .stage{flex:1;min-height:0;display:flex;overflow:auto}
    #viewer .stage img{margin:auto;flex:none;max-width:100%;max-height:100%;cursor:zoom-in;user-select:none}
    #viewer .stage img.big{max-width:none;max-height:none;cursor:grab}
    #viewer [hidden]{display:none!important}
    #viewer .bar{align-items:center}
    #viewer p{text-align:center;padding:.5rem}
  </style>`);
  document.body.insertAdjacentHTML("beforeend", `<dialog id="viewer" aria-label="Picture viewer">
    <div class="bar">
      <button data-a="prev" aria-label="Previous picture" title="Previous picture"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M15 5l-7 7 7 7"/></svg></button><span></span><button data-a="next" aria-label="Next picture" title="Next picture"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M9 5l7 7-7 7"/></svg></button>
      <button data-a="out" aria-label="Zoom out" title="Zoom out"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M5 12h14"/></svg></button><button data-a="in" aria-label="Zoom in" title="Zoom in"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M12 5v14M5 12h14"/></svg></button><button data-a="close" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="stage"><img alt="" draggable="false"></div>
    <p></p>
    <div class="bar row links"></div>
  </dialog>`);

  const box = document.getElementById("viewer"), stage = box.querySelector(".stage");
  const pic = stage.querySelector("img"), links = box.querySelector(".links"), count = box.querySelector("span"), text = box.querySelector("p");
  let scale = 1, base = 0, start = null, dragged = false;
  let list = [], at = 0, swipe = null;

  const zoom = next => {
    if (scale === 1) base = pic.clientWidth;
    scale = Math.min(5, Math.max(1, next));
    pic.classList.toggle("big", scale > 1);
    pic.style.width = scale > 1 ? base * scale + "px" : "";
  };
  const show = n => {
    zoom(1);
    at = (n + list.length) % list.length;
    pic.src = list[at].src;
    pic.alt = list[at].caption || "";
    text.innerHTML = list[at].caption || "";
    count.textContent = `${at + 1} / ${list.length}`;
    stage.scrollTo(0, 0);
  };
  // Slides come from the picture's gallery or photo album. Buttons come from its item's links.
  const open = img => {
    const gallery = img.closest(".gallery"), album = img.closest(".grid.photos"), item = img.closest("article, figure");
    let n = 0;
    if (gallery) {
      list = JSON.parse(gallery.dataset.images);
      n = Number(gallery.dataset.n || 0);
    } else if (album) {
      const figures = [...album.children];
      list = figures.map(f => ({ src: f.querySelector("img").src, caption: f.querySelector("figcaption")?.innerHTML }));
      n = figures.indexOf(item);
    } else list = [{ src: img.currentSrc || img.src, caption: img.alt }];

    links.innerHTML = "";
    item?.querySelectorAll(".row a").forEach(a => links.append(a.cloneNode(true)));
    const a = img.closest("a");
    if (a && !album) {
      const button = a.cloneNode(false);
      button.className = "btn";
      button.textContent = "Visit page";
      links.append(button);
    }
    box.querySelectorAll('[data-a="prev"], [data-a="next"], span').forEach(el => (el.hidden = list.length < 2));
    show(n);
    box.showModal();
  };

  const main = document.querySelector("main");
  main.querySelectorAll("img:not(.icon)").forEach(img => { if (!img.closest("a")) img.tabIndex = 0; });
  main.addEventListener("click", e => {
    const img = e.target.closest("img:not(.icon)") || (e.target.matches("a") && e.target.querySelector("img:not(.icon)"));
    if (!img || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    open(img);
  });
  main.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches("img")) open(e.target);
  });

  box.addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "close" || e.target === stage) box.close();
    else if (a === "prev") show(at - 1);
    else if (a === "next") show(at + 1);
    else if (a === "in") zoom(scale + 0.5);
    else if (a === "out") zoom(scale - 0.5);
    else if (e.target === pic && !dragged) zoom(scale > 1 ? 1 : 2.5);
  });
  box.addEventListener("keydown", e => {
    if (list.length < 2) return;
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  // Swipe between pictures on touch screens when not zoomed
  stage.addEventListener("touchstart", e => (swipe = e.touches.length === 1 ? e.touches[0].clientX : null), { passive: true });
  stage.addEventListener("touchend", e => {
    const moved = swipe === null ? 0 : e.changedTouches[0].clientX - swipe;
    if (scale === 1 && list.length > 1 && Math.abs(moved) > 60) show(at + (moved < 0 ? 1 : -1));
  }, { passive: true });
  stage.addEventListener("wheel", e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    zoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  // Mouse drag to move a zoomed picture (touch screens scroll on their own)
  pic.addEventListener("pointerdown", e => {
    dragged = false;
    if (e.pointerType !== "mouse") return;
    start = { x: e.clientX + stage.scrollLeft, y: e.clientY + stage.scrollTop, cx: e.clientX, cy: e.clientY };
    pic.setPointerCapture(e.pointerId);
  });
  pic.addEventListener("pointermove", e => {
    if (!start) return;
    if (Math.hypot(e.clientX - start.cx, e.clientY - start.cy) > 5) dragged = true;
    stage.scrollLeft = start.x - e.clientX;
    stage.scrollTop = start.y - e.clientY;
  });
  pic.addEventListener("pointerup", () => (start = null));
  pic.addEventListener("pointercancel", () => (start = null));
})();
