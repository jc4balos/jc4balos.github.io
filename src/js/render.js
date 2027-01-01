const out = (url, html, cls = "") =>
  `<a class="${cls}" href="${url}"${url.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>${html}</a>`;

// Optional parts shared by every item. A part you leave out is not shown.
const esc = (v) =>
  String(v)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;");
const photos = (i) =>
  (i.images || (i.image ? [i.image] : [])).map((p) =>
    typeof p === "string" ? { src: p } : p,
  );
const gallery = (i) => {
  const list = photos(i);
  if (!list.length) return "";
  const first = list[0];
  return `<div class="gallery" data-images="${esc(JSON.stringify(list))}">
    <img src="${esc(first.src)}" alt="${esc(first.caption || i.title)}" loading="lazy">
    <p class="caption">${first.caption || ""}</p>
    ${list.length > 1 ? `<div class="controls"><button data-step="-1" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M15 5l-7 7 7 7"/></svg></button><span>1 / ${list.length}</span><button data-step="1" aria-label="Next picture"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M9 5l7 7-7 7"/></svg></button></div>` : ""}
  </div>`;
};
const chips = (list) =>
  list?.length ? `<ul>${list.map((s) => `<li>${s}</li>`).join("")}</ul>` : "";
const extras = (i) =>
  (i.details
    ? `<dl>${Object.entries(i.details)
        .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
        .join("")}</dl>`
    : "") +
  (i.bullets?.length
    ? `<ol class="bullets">${i.bullets.map((b) => `<li>${b}</li>`).join("")}</ol>`
    : "") +
  chips(i.stack);
const buttons = (i) => {
  const list = [
    ...(i.link ? [{ label: i.linkText || "Open", url: i.link }] : []),
    ...(i.links || []),
  ];
  return list.length
    ? `<div class="row">${list.map((l) => out(l.url, l.label, "btn")).join("")}</div>`
    : "";
};
const body = (i) =>
  `${i.tag || i.date ? `<b class="tag">${i.tag || i.date}</b>` : ""}<h3>${i.title}</h3>${i.text ? `<p>${i.text}</p>` : ""}${extras(i)}${buttons(i)}`;
const card = (i) =>
  `<article class="box card">${gallery(i)}${body(i)}</article>`;

const TYPES = {
  cards: card,
  timeline: card,
  projects: (p) =>
    `<article class="box project${photos(p).length ? "" : " solo"}">${gallery(p)}<div class="info">${body(p)}</div></article>`,
  images: (i) => {
    const img = `<img src="${i.src}" alt="${i.alt || ""}" loading="lazy">`;
    return `<figure class="box">${i.link ? out(i.link, img) : img}</figure>`;
  },
  photos: (i) =>
    `<figure class="box">${out(i.src, `<img src="${i.src}" alt="${esc(i.caption || "Photo")}" loading="lazy">`)}${i.caption ? `<figcaption>${i.caption}</figcaption>` : ""}</figure>`,
};

const { hero, socials } = SITE;
const sections = SITE.sections.filter((s) => !s.hidden);
const links =
  sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("") +
  `<a href="#contact">Contact</a>`;
const social = socials
  .filter((s) => s.url)
  .map((s) =>
    out(
      s.url,
      (s.icon ? `<img class="icon" src="${s.icon}" alt="">` : "") + s.label,
      "btn",
    ),
  )
  .join("");

nav.innerHTML = links;
document.getElementById("top").innerHTML =
  `
  <div class="hero">
    <div class="intro"><h1>${hero.name}</h1><p class="role">${hero.role}</p><p>${hero.intro}</p><div class="row"><a class="btn" href="#contact">Send an inquiry</a>${social}</div></div>
    <div class="photo"><img src="${hero.photo}" alt="${hero.name}"></div>
  </div>` +
  sections
    .map(
      (s) =>
        `<section id="${s.id}"><h2>${s.title}</h2><div class="grid ${s.type}${s.wide ? " wide" : ""}">${s.items.map(TYPES[s.type]).join("")}</div></section>`,
    )
    .join("") +
  `
  <section id="contact"><h2>${SITE.contact.title}</h2><div class="box contact">
    <p>${SITE.contact.text}</p>
    <form id="inquiry">
      <label>Your name<input name="name" autocomplete="name" required></label>
      <label>Your email<input name="email" type="email" autocomplete="email" required></label>
      <label>Contact number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="09XX XXX XXXX" pattern="[0-9+\\(\\)\\s\\-]{7,20}" title="Enter a valid phone number" required></label>
      <label>What do you need?<select name="subject" required>
        <option value="">Choose one</option>
        <option>Websites and Apps</option>
        <option>Computer and Network Setup</option>
        <option>Other</option>
      </select></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <input type="checkbox" name="botcheck" hidden tabindex="-1">
      <button>Send message</button>
      <p id="form-status" role="status" aria-live="polite"></p>
      <small>Your details are used only to reply to your inquiry.</small>
    </form>
    <div class="row">${social}</div>
  </div></section>`;
footer.innerHTML = `<p>Designed and developed by Jc Abalos, © ${new Date().getFullYear()}</p><div class="row">${social}</div>`;

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-step]");
  if (!btn) return;
  const g = btn.closest(".gallery"),
    list = JSON.parse(g.dataset.images);
  const n =
    (Number(g.dataset.n || 0) + Number(btn.dataset.step) + list.length) %
    list.length;
  g.dataset.n = n;
  const img = g.querySelector("img");
  img.src = list[n].src;
  img.alt = list[n].caption || "";
  g.querySelector(".caption").innerHTML = list[n].caption || "";
  g.querySelector("span").textContent = `${n + 1} / ${list.length}`;
});

// Emails the inquiry through Web3Forms (web3forms.com)
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "inquiry") return;
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector("button");
  const formData = new FormData(form);
  formData.append("access_key", "38970b4d-0bce-459c-a352-97837f3d2983");

  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;
  const status = form.querySelector("#form-status");
  status.textContent = "";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();

    if (response.ok && data.success) {
      status.textContent = "Thank you! Your message has been sent.";
      form.reset();
    } else {
      status.textContent = "Your message was not sent: " + data.message;
    }
  } catch (error) {
    status.textContent = "Something went wrong. Please try again.";
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// Light and dark mode
const themeButton = document.getElementById("theme"),
  root = document.documentElement;
const label = () =>
  (themeButton.textContent =
    root.dataset.theme === "dark" ? "Light mode" : "Dark mode");
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
  label();
});
label();

// Slide elements in when they appear on screen
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        seen.unobserve(en.target);
      }),
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".intro > *, .photo, h2, .grid > *, .contact")
    .forEach((el, i) => {
      el.classList.add("reveal");
      el.style.animationDelay = (i % 4) * 90 + "ms";
      seen.observe(el);
    });
}

// Scroll the contact section to the middle of the screen
document.addEventListener("click", (e) => {
  if (!e.target.closest('a[href="#contact"]')) return;
  e.preventDefault();
  const section = document.getElementById("contact");
  const fits = section.offsetHeight < window.innerHeight;
  section.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: fits ? "center" : "start",
  });
});
