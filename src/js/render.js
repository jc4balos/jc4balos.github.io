const out = (url, html, cls = "") => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${html}</a>`;

const TYPES = {
  cards: i => `<article class="box card">${i.image ? `<img src="${i.image}" alt="${i.title} certificate" loading="lazy">` : ""}<h3>${i.title}</h3><p>${i.text}</p>${i.link ? out(i.link, i.linkText || "Open", "btn") : ""}</article>`,
  projects: p => `<article class="box project${p.images ? "" : " solo"}">
    ${p.images ? `<div class="gallery" data-images='${JSON.stringify(p.images)}'>
      <img src="${p.images[0]}" alt="${p.title} screenshot" loading="lazy">
      ${p.images.length > 1 ? `<div class="controls"><button data-step="-1">Previous</button><span>1 / ${p.images.length}</span><button data-step="1">Next</button></div>` : ""}
    </div>` : ""}
    <div class="info">${p.tag ? `<b class="tag">${p.tag}</b>` : ""}<h3>${p.title}</h3><p>${p.text}</p>
      <ul>${p.stack.map(s => `<li>${s}</li>`).join("")}</ul><div class="row">${(p.links || []).map(l => out(l.url, l.label, "btn")).join("")}</div></div>
  </article>`,
  images: i => {
    const img = `<img src="${i.src}" alt="${i.alt}" loading="lazy">`;
    return `<figure class="box">${i.link ? out(i.link, img) : img}</figure>`;
  },
  timeline: i => `<article class="box card"><b class="tag">${i.date}</b><h3>${i.title}</h3><p>${i.text}</p></article>`,
};

const { hero, socials, sections } = SITE;
const links = sections.map(s => `<a href="#${s.id}">${s.title}</a>`).join("") + `<a href="#contact">Contact</a>`;
const social = socials.map(s => out(s.url, (s.icon ? `<img class="icon" src="${s.icon}" alt="">` : "") + s.label, "btn")).join("");

nav.innerHTML = links;
document.getElementById("top").innerHTML = `
  <div class="hero">
    <div class="intro"><h1>${hero.name}</h1><p class="role">${hero.role}</p><p>${hero.intro}</p><div class="row"><a class="btn" href="#contact">Send an inquiry</a>${social}</div></div>
    <div class="photo"><img src="${hero.photo}" alt="${hero.name}"></div>
  </div>` +
  sections.map(s => `<section id="${s.id}"><h2>${s.title}</h2><div class="grid ${s.type}${s.wide ? " wide" : ""}">${s.items.map(TYPES[s.type]).join("")}</div></section>`).join("") + `
  <section id="contact"><h2>${SITE.contact.title}</h2><div class="box contact">
    <p>${SITE.contact.text}</p>
    <form id="inquiry">
      <label>Your name<input name="name" autocomplete="name" required></label>
      <label>Your email<input name="email" type="email" autocomplete="email" required></label>
      <label>Subject<input name="_subject" required></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <input type="text" name="_honey" hidden tabindex="-1">
      <button>Send message</button>
      <p id="status" role="status"></p>
    </form>
    <div class="row">${social}</div>
  </div></section>`;
footer.innerHTML = `<p>Designed and developed by Jc Abalos, © ${new Date().getFullYear()}</p><div class="row">${social}</div>`;

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-step]");
  if (!btn) return;
  const g = btn.closest(".gallery"), list = JSON.parse(g.dataset.images);
  const n = (Number(g.dataset.n || 0) + Number(btn.dataset.step) + list.length) % list.length;
  g.dataset.n = n;
  g.querySelector("img").src = list[n];
  g.querySelector("span").textContent = `${n + 1} / ${list.length}`;
});

// Emails the inquiry to LINKS.email through FormSubmit (formsubmit.co)
document.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, button = form.querySelector("button");
  const say = text => (form.querySelector("#status").textContent = text);
  button.disabled = true;
  say("Sending your message.");
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${LINKS.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json();
    if (!res.ok || String(data.success) !== "true") throw new Error();
    form.reset();
    say("Message sent. Thank you!");
  } catch {
    say(`Your message wasn’t sent. Please try again, or email ${LINKS.email}.`);
  }
  button.disabled = false;
});

// Light and dark mode
const themeButton = document.getElementById("theme"), root = document.documentElement;
const label = () => (themeButton.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode");
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.theme = root.dataset.theme; } catch {}
  label();
});
label();

// Slide elements in when they appear on screen
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    seen.unobserve(en.target);
  }), { threshold: 0.1 });
  document.querySelectorAll(".intro > *, .photo, h2, .grid > *, .contact").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.animationDelay = (i % 4) * 90 + "ms";
    seen.observe(el);
  });
}
