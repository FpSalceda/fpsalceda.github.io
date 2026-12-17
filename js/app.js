/* ============================================================
   CFP Ntra. Sra. de la Salceda — Aplicación (router + páginas)
   ============================================================ */

/* ---------- Iconos SVG ---------- */
const IC = {
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>',
  pin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  phone: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  wa: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  download: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  doc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/></svg>',
  clock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  calendar: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
  bell: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  megaphone: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  shield: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  send: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 21.7a.5.5 0 0 0 .94-.02l6.5-19a.5.5 0 0 0-.63-.63l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/></svg>',
  clipboard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>',
  book: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>',
  flag: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>',
  monitor: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
  rocket: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  instagram: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
  facebook: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  users: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  target: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
};

/* ---------- Utilidades ---------- */
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fechaES(iso) {
  const meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const p = String(iso).split("-");
  if (p.length !== 3) return iso;
  return `${parseInt(p[2], 10)} de ${meses[parseInt(p[1], 10) - 1]} de ${p[0]}`;
}

/* Componente: email con botón de copiar (no es un enlace mailto) */
function copyMail(email, extraClass = "") {
  return `<span class="copy-mail ${extraClass}">
    <span class="mail-addr">${esc(email)}</span>
    <button type="button" class="copy-btn" data-copy="${esc(email)}" aria-label="Copiar el correo ${esc(email)}">${IC.copy}<span>Copiar</span></button>
  </span>`;
}

function bindCopyButtons(root) {
  root.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const txt = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(txt);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const label = btn.querySelector("span:last-child") || btn;
      const prev = label.textContent;
      btn.classList.add("ok");
      label.textContent = "Hecho ✓";
      setTimeout(() => {
        btn.classList.remove("ok");
        label.textContent = prev;
      }, 1800);
    });
  });
}

/* Reveal on scroll */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revealObserver.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12 }
);
function bindReveals(root) {
  root.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
  setTimeout(() => root.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible")), 3000);
}

/* ---------- Banner estacional ---------- */
function estacionActual(d = new Date()) {
  const m = d.getMonth() + 1, dia = d.getDate();
  if ((m === 12 && dia >= 1) || (m === 1 && dia <= 6)) return 5;
  if (m === 1 || m === 2 || (m === 3 && dia < 20)) return 2;
  if ((m === 3 && dia >= 20) || m === 4 || m === 5 || (m === 6 && dia < 21)) return 3;
  if ((m === 6 && dia >= 21) || m === 7 || m === 8 || (m === 9 && dia < 23)) return 4;
  return 1;
}
function renderSeasonBanner() {
  const q = new URLSearchParams(location.search);
  const forced = parseInt(q.get("estacion") || q.get("season") || "", 10);
  const est = ESTACIONES.find((e) => e.id === forced) || ESTACIONES.find((e) => e.id === estacionActual());
  const el = document.getElementById("season-banner");
  el.style.backgroundImage = `url("${est.foto}")`;
  el.style.backgroundPosition = est.posicion;
  el.setAttribute("aria-label", `Fotografía de temporada: ${est.nombre}`);
}

/* ---------- Estructura común ---------- */
const NAV_ITEMS = [
  { to: "/centro", label: "Centro" },
  { to: "/estudios", label: "Estudios" },
  { to: "/secretaria", label: "Secretaría" },
  { to: "/horario-calendario", label: "Horario y Calendario" },
  { to: "/libros-de-texto", label: "Libros de texto" },
  { to: "/encuestas", label: "Encuestas" },
  { to: "/telegram", label: "Alumnos" },
];

function renderTopbar() {
  document.getElementById("topbar").innerHTML = `
  <div class="topbar">
    <div class="container-x">
      <span class="tb-item">${IC.pin} ${esc(CENTRO.direccion)}</span>
      <span class="tb-group">
        <a class="tb-item" href="tel:+34${CENTRO.telefono.replace(/\s/g, "")}">${IC.phone} ${esc(CENTRO.telefono)}</a>
        <a class="tb-item tb-wa" href="${CENTRO.whatsapp.url}" target="_blank" rel="noopener">${IC.wa} WhatsApp</a>
      </span>
      <span class="tb-item">${IC.mail} ${copyMail(CENTRO.email)}</span>
    </div>
  </div>`;
}

function renderHeader(active) {
  const links = NAV_ITEMS.map(
    (n) => `<a href="#${n.to}" class="${active === n.to ? "active" : ""}">${esc(n.label)}</a>`
  ).join("");
  document.getElementById("site-header").innerHTML = `
    <div class="container-x header-inner">
      <a class="brand" href="#/" aria-label="Inicio — ${esc(CENTRO.nombre)}">
        <img src="./images/logo.png" alt="Logotipo del ${esc(CENTRO.nombre)}" />
        <span>
          <span class="brand-name">${esc(CENTRO.nombre)}</span><br />
          <span class="brand-sub">${esc(CENTRO.localidad)}</span>
        </span>
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir menú"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="3.5" y1="7" x2="20.5" y2="7"/><line x1="3.5" y1="12" x2="20.5" y2="12"/><line x1="3.5" y1="17" x2="20.5" y2="17"/></svg></button>
      <nav class="main-nav" id="main-nav" aria-label="Navegación principal">${links}</nav>
    </div>`;
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
  <div class="on-navy">
    <div class="container-x footer-grid">
      <div>
        <h3>${esc(CENTRO.nombre)}</h3>
        <p class="f-kicker">Centro concertado de Formación Profesional</p>
        <p class="mt-20">Enseñanza oficial y gratuita, cofinanciada por el Fondo Social Europeo y la Consejería de Educación de la Región de Murcia.</p>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul class="f-contact">
          <li>${IC.pin} <span>${esc(CENTRO.direccion)}</span></li>
          <li>${IC.mail} ${copyMail(CENTRO.email)}</li>
          <li>${IC.phone} <a href="tel:+34${CENTRO.telefono.replace(/\s/g, "")}" style="color:inherit">${esc(CENTRO.telefono)}</a></li>
          <li>${IC.wa} <a href="${CENTRO.whatsapp.url}" target="_blank" rel="noopener" style="color:inherit">WhatsApp ${esc(CENTRO.whatsapp.numero)}</a></li>
        </ul>
      </div>
      <div>
        <h4>Síguenos</h4>
        <div class="f-social">
          <a href="${CENTRO.redes.instagram}" target="_blank" rel="noopener" aria-label="Instagram del centro">${IC.instagram}</a>
          <a href="${CENTRO.redes.facebook}" target="_blank" rel="noopener" aria-label="Facebook del centro">${IC.facebook}</a>
        </div>
      </div>
    </div>
    <div class="container-x footer-legal">
      <span>© ${new Date().getFullYear()} ${esc(CENTRO.nombre)}. Centro Concertado de Formación Profesional.</span>
      <span><a href="#/admin">Panel de noticias</a></span>
    </div>
  </div>`;
}

/* Banner lateral de enlaces (solo home) */
function renderSideBanner(visible) {
  const el = document.getElementById("side-banner");
  if (!visible) {
    el.classList.remove("visible");
    el.innerHTML = "";
    return;
  }
  el.innerHTML = SIDE_LINKS.map(
    (l) => `<a class="side-link" href="${l.url}" ${l.external ? 'target="_blank" rel="noopener"' : ""}>
      ${l.img ? `<img class="side-icon" src="${l.img}" alt="" loading="lazy" />` : IC[l.icon] || IC.external}<span>${esc(l.label)}</span></a>`
  ).join("");
  el.classList.add("visible");
}

/* ---------- Noticias: almacén ---------- */
const LS_NOTICIAS = "cfp_noticias_local";
let cacheNoticias = null;

async function fetchNoticiasJSON() {
  if (cacheNoticias) return cacheNoticias;
  try {
    const r = await fetch("./noticias.json", { cache: "no-store" });
    if (r.ok) {
      cacheNoticias = await r.json();
      return cacheNoticias;
    }
  } catch {}
  cacheNoticias = [...NOTICIAS_DEFAULT];
  return cacheNoticias;
}
function noticiasLocal() {
  try {
    const s = localStorage.getItem(LS_NOTICIAS);
    if (s) return JSON.parse(s);
  } catch {}
  return null;
}
async function getNoticias() {
  // Borrador local solo si existe (edición en curso del administrador);
  // el resto de visitas leen siempre la versión publicada en la web.
  const local = noticiasLocal();
  if (local) return local;
  return await fetchNoticiasJSON();
}
function saveNoticias(list) {
  localStorage.setItem(LS_NOTICIAS, JSON.stringify(list));
  cacheNoticias = list;
}
async function getNoticiasOrdenadas() {
  return (await getNoticias()).sort((a, b) => b.fecha.localeCompare(a.fecha));
}

/* ============================================================
   PÁGINAS
   ============================================================ */

/* ---------- HOME ---------- */
async function pageHome(main) {
  const noticias = (await getNoticiasOrdenadas()).slice(0, 3);

  const newsRows = noticias
    .map(
      (n, i) => `
      <a class="news-row reveal" href="#/noticias/${esc(n.id)}">
        <span class="news-idx">${String(i + 1).padStart(2, "0")}</span>
        <span class="news-date">${esc(fechaES(n.fecha))}</span>
        <span>
          <h3>${esc(n.titulo)}</h3>
          <p>${esc(n.resumen)}</p>
        </span>
        <span aria-hidden="true" style="padding-top:10px">${IC.arrow}</span>
      </a>`
    )
    .join("");

  main.innerHTML = `
    <!-- Hero: vídeo promocional en lugar de la animación -->
    <section class="hero">
      <div class="hero-left">
        <h1 class="reveal">Tu futuro<br /><em>empieza</em> aquí</h1>
        <p class="lede reveal">Centro concertado de Formación Profesional en Las Torres de Cotillas. FP de Grado Medio y Grado Básico con salida directa al mundo laboral.</p>
        <div class="hero-ctas reveal">
          <a href="#/estudios" class="btn-primary">Descubre nuestros ciclos ${IC.arrow}</a>
          <button class="btn-outline" id="btn-video-completo" type="button">${IC.play} Ver vídeo completo</button>
        </div>
      </div>
      <div class="hero-right reveal">
        <video src="./images/video-teaser.mp4" poster="./images/video-poster.jpg" muted loop autoplay playsinline preload="metadata" aria-label="Vídeo de presentación del centro"></video>
        <button class="video-open-badge" id="btn-video-badge" type="button" aria-label="Ver el vídeo completo con sonido">${IC.play} Con sonido · 6 min</button>
        <p class="hero-video-caption">Formación · Práctica · Inserción — Desde 1978</p>
      </div>
    </section>

    <!-- Últimas noticias (justo debajo del hero) -->
    <section class="section-block" aria-labelledby="t-noticias">
      <div class="container-x">
        <div class="reveal" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px">
          <div>
            <span class="section-badge">Actualidad</span>
            <h2 class="section-title" id="t-noticias">Últimas noticias</h2>
          </div>
          <a href="#/noticias" class="btn-outline">Ver todas las noticias ${IC.arrow}</a>
        </div>
        <div class="news-list">${newsRows}</div>
      </div>
    </section>`;

  // Botones para abrir el vídeo completo con sonido
  const abrir = () => openVideoModal();
  const b1 = document.getElementById("btn-video-completo");
  const b2 = document.getElementById("btn-video-badge");
  if (b1) b1.addEventListener("click", abrir);
  if (b2) b2.addEventListener("click", abrir);
}

/* Modal con el vídeo completo (audio + controles) */
function openVideoModal() {
  if (document.getElementById("video-modal")) return;
  const m = document.createElement("div");
  m.className = "video-modal";
  m.id = "video-modal";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.setAttribute("aria-label", "Vídeo completo del centro");
  m.innerHTML = `
    <button class="vm-close" type="button" aria-label="Cerrar vídeo">✕ Cerrar</button>
    <div class="vm-box">
      <video src="./images/video-completo.mp4" poster="./images/video-completo-poster.jpg" controls autoplay playsinline></video>
    </div>`;
  document.body.appendChild(m);
  const close = () => {
    const v = m.querySelector("video");
    if (v) v.pause();
    m.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  m.addEventListener("click", (e) => { if (e.target === m) close(); });
  m.querySelector(".vm-close").addEventListener("click", close);
}

/* ---------- CENTRO ---------- */
function pageCentro(main) {
  const docs = CENTRO_INFO.documentos
    .map(
      (d) => `<li><a href="${d.url}" target="_blank" rel="noopener"><span>${esc(d.nombre)}</span>${IC.external}</a></li>`
    )
    .join("");

  const equipo = CENTRO_INFO.equipoDirectivo
    .map(
      (e) => `<div class="kv-row"><span><strong>${esc(e.cargo)}</strong><br /><span class="small-note">${esc(e.detalle)}</span></span></div>`
    )
    .join("");

  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Nuestro centro</span>
        <h1>El Centro</h1>
        <p class="lede">Conoce nuestras señas de identidad, dónde estamos, los documentos oficiales que nos rigen y el equipo directivo.</p>
        <nav class="subnav" aria-label="Apartados de la sección Centro">
          <a href="#centro-identidad">Identidad y objetivos</a>
          <a href="#centro-video">Vídeo del centro</a>
          <a href="#centro-localizacion">Localización</a>
          <a href="#centro-documentos">Documentos</a>
          <a href="#centro-equipo">Equipo directivo</a>
        </nav>
      </div>
    </section>

    <section class="section-block" id="centro-identidad">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.target} Señas de identidad</p>
          <h2 class="section-title">Identidad y objetivos</h2>
        </div>
        <div class="section-lede reveal" style="max-width:56rem">
          ${CENTRO_INFO.identidad.map((p) => `<p>${esc(p)}</p>`).join("")}
          <h3 style="margin-top:34px">Objetivos del centro</h3>
          <ol style="padding-left:22px">
            ${CENTRO_INFO.objetivos.map((o) => `<li style="margin-bottom:14px">${esc(o)}</li>`).join("")}
          </ol>
        </div>
      </div>
    </section>

    <section class="section-block" id="centro-video">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.play} Conócenos por dentro</p>
          <h2 class="section-title">El centro en vídeo</h2>
          <p class="section-lede">Seis minutos recorriendo el centro: instalaciones, profesorado de cada familia profesional y alumnado en clase y en prácticas.</p>
        </div>
        <div class="video-frame mt-40 reveal">
          <video src="./images/video-completo.mp4" poster="./images/video-completo-poster.jpg" controls preload="none" aria-label="Vídeo completo de presentación del centro (6 minutos)"></video>
        </div>
      </div>
    </section>

    <section class="section-block" id="centro-localizacion">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.pin} Dónde estamos</p>
          <h2 class="section-title">Localización</h2>
        </div>
        <div class="split mt-40">
          <div>
            <p class="h-label">${IC.pin} Dirección</p>
            <div class="kv-row"><span>Dirección</span><span class="kv-v">C/ Mayor, 21</span></div>
            <div class="kv-row"><span>Localidad</span><span class="kv-v">Las Torres de Cotillas</span></div>
            <div class="kv-row"><span>Código postal</span><span class="kv-v">30565</span></div>
            <div class="kv-row"><span>Provincia</span><span class="kv-v">Murcia</span></div>
          </div>
          <div>
            <p class="h-label">${IC.phone} Contacto</p>
            <div class="kv-row"><span>Teléfono</span><span class="kv-v"><a href="tel:+34968627319" style="text-decoration:none">${esc(CENTRO.telefono)}</a></span></div>
            <div style="margin-top:22px">${IC.mail} ${copyMail(CENTRO.email)}</div>
            <p class="small-note mt-20">Correo corporativo del centro. Pulsa «Copiar» para tenerlo en el portapapeles con un clic.</p>
          </div>
        </div>
        <iframe
          class="map-frame reveal"
          title="Mapa: C/ Mayor, 21, Las Torres de Cotillas"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=${encodeURIComponent(CENTRO.direccionMaps)}&output=embed"></iframe>
        <p class="small-note mt-20"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CENTRO.direccionMaps)}" target="_blank" rel="noopener">Abrir en Google Maps ${IC.external}</a></p>
      </div>
    </section>

    <section class="section-block" id="centro-documentos">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.doc} Documentación oficial</p>
          <h2 class="section-title">Documentos del centro</h2>
          <p class="section-lede">Documentos oficiales de organización y funcionamiento del centro, actualizados al curso 2026-2027, en PDF para descargar.</p>
        </div>
        <ul class="doc-list mt-40 reveal" style="border:1px solid var(--line);padding:6px 26px">
          ${docs}
        </ul>
      </div>
    </section>

    <section class="section-block last" id="centro-equipo">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.users} Equipo directivo</p>
          <h2 class="section-title">Equipo directivo</h2>
          <p class="section-lede">Para cualquier gestión con el equipo directivo, contacta a través de Secretaría o del correo corporativo del centro.</p>
        </div>
        <div class="split mt-40">
          <div>${equipo}</div>
          <div>
            <p class="h-label">${IC.mail} Contacto directivo</p>
            <p style="margin-top:0">Escribe al correo corporativo del centro:</p>
            ${copyMail(CENTRO.email)}
            <p class="small-note mt-20">Teléfono: <a href="tel:+34968627319">${esc(CENTRO.telefono)}</a> · Horario de atención: de 9:00 a 14:00, de lunes a viernes.</p>
          </div>
        </div>
      </div>
    </section>`;

  // Anclas internas de la subnavegación (scroll suave sin cambiar el hash de ruta)
  main.querySelectorAll('.subnav a').forEach((a) => {
    a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const target = main.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ---------- ESTUDIOS ---------- */
function pageEstudios(main) {
  const modChips = (lista) =>
    `<div class="chips">${lista.map(([m, h]) => `<span>${esc(m)} <em>${h}&nbsp;h</em></span>`).join("")}</div>`;

  const ciclos = CICLOS.map(
    (c, i) => `
    <article class="ciclo reveal" id="ciclo-${c.id}">
      <div class="ciclo-main">
        <span class="ciclo-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="ciclo-tipo">${esc(c.tipo)} · ${esc(c.duracion)}</span>
        <h3>${esc(c.nombre)}</h3>
        <p>${esc(c.descripcion)}</p>
        <h4>Qué aprenderás</h4>
        <ul class="check-list">${c.competencias.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>Módulos profesionales</h4>
        <p class="mod-curso">1.º curso</p>
        ${modChips(c.modulos.curso1)}
        <p class="mod-curso">2.º curso</p>
        ${modChips(c.modulos.curso2)}
      </div>
      <aside class="ciclo-side">
        <h4>Salidas profesionales</h4>
        <ul class="side-list">${c.salidas.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <h4>Requisitos de acceso</h4>
        <p class="side-note">${esc(c.requisitos)}</p>
        <h4>Continuidad</h4>
        <p class="side-note">${esc(c.continuidad)}</p>
      </aside>
    </article>`
  ).join("");

  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Oferta formativa</span>
        <h1>Estudios impartidos</h1>
        <p class="lede">Cinco ciclos formativos oficiales: dos de Grado Medio y tres de Formación Profesional Básica. Enseñanza gratuita, cofinanciada por el Fondo Social Europeo.</p>
        <nav class="subnav" aria-label="Ciclos formativos impartidos">
          ${CICLOS.map((c) => `<a href="#ciclo-${c.id}">${esc(c.nombre)}</a>`).join("")}
        </nav>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x">
        ${ciclos}
        <p class="small-note" style="margin-top:36px">Módulos profesionales según la <a href="https://llegarasalto.com" target="_blank" rel="noopener">Guía de Formación Profesional de la Región de Murcia · Llegarás Alto</a>.</p>
        <div class="cta-band reveal">
          <p>¿Te interesa alguno de estos ciclos?</p>
          <div>
            <p style="font-family:var(--font-body);font-size:17px;font-weight:600;margin:0 0 12px">Solicita información en el siguiente email:</p>
            ${copyMail(CENTRO.email)}
          </div>
        </div>
      </div>
    </section>`;

  // Anclas internas de la subnavegación (scroll suave sin cambiar el hash de ruta)
  main.querySelectorAll('.subnav a').forEach((a) => {
    a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const target = main.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ---------- SECRETARÍA ---------- */
function pageSecretaria(main) {
  const docGroups = SECRETARIA.documentos
    .map(
      (g) => `
      <div class="doc-group">
        <h3>${esc(g.grupo)}</h3>
        <ul class="doc-list">
          ${g.items
            .map(
              (d) => `<li><a href="${d.url}" target="_blank" rel="noopener"><span>${esc(d.nombre)}</span>${IC.download}</a></li>`
            )
            .join("")}
        </ul>
      </div>`
    )
    .join("");

  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Atención y trámites</span>
        <h1>Secretaría</h1>
        <p class="lede">Tu punto de contacto para matrícula, certificados, becas y cualquier gestión académica. Atención personalizada para alumnado y familias.</p>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x">
        <div class="split reveal">
          <div>
            <p class="h-label">${IC.clock} Horario de atención</p>
            <div class="kv-row"><span>Lunes a viernes</span><span class="kv-v">9:00 – 14:00</span></div>
            <p class="small-note mt-20">${esc(SECRETARIA.notaCita)}</p>

            <p class="h-label mt-40">${IC.pin} Dónde estamos</p>
            <p style="margin-top:0">${esc(CENTRO.direccion)}</p>
            <p style="display:flex;align-items:center;gap:8px">${IC.phone} <a href="tel:+34968627319" style="text-decoration:none">${esc(CENTRO.telefono)}</a></p>

            <p class="h-label mt-40">${IC.mail} Certificaciones académicas</p>
            <p>Solicitud de documentos y/o certificaciones académicas enviando un correo electrónico a:</p>
            ${copyMail(CENTRO.emailSecretaria)}
            <p class="small-note mt-20">Indica en el correo el tipo de certificación y el DNI y/o NIE del interesado/a.</p>
          </div>
          <div>
            <p class="h-label">${IC.download} Documentos y descargas</p>
            <p style="margin-top:0;color:var(--muted)">Impresos y documentación oficial, actualizados desde la web oficial del centro, listos para descargar y entregar en Secretaría.</p>
            ${docGroups}
          </div>
        </div>
      </div>
    </section>`;
}

/* ---------- HORARIO Y CALENDARIO ---------- */
function pageHorario(main) {
  const horas = HORARIO.horas
    .map(
      (h) => `<div class="kv-row ${h.hora === "Recreo" ? "hl" : ""}"><span>${esc(h.hora)}</span><span class="kv-v">${esc(h.franja)}</span></div>`
    )
    .join("");
  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Organización del curso</span>
        <h1>Horario y calendario</h1>
        <p class="lede">Jornada continua de mañana y calendario escolar oficial del curso.</p>
      </div>
    </section>
    <section class="section-block">
      <div class="container-x">
        <div class="split reveal">
          <div>
            <p class="h-label">${IC.clock} Horario general</p>
            <p style="margin-top:0">${esc(HORARIO.intro)}</p>
            ${horas}
          </div>
          <div class="on-navy">
            <p class="h-label">${IC.calendar} Calendario escolar</p>
            <p style="margin-top:0">Descargas del curso 2026-2027:</p>
            <ul class="doc-list">
              <li><a href="./documentos/calendario-escolar-2026-27.pdf" target="_blank" rel="noopener"><span>Calendario escolar oficial 2026-2027</span>${IC.download}</a></li>
              <li><a href="./documentos/calendarios-clase-2026-27-v1.pdf" target="_blank" rel="noopener"><span>Calendarios de clase por grupos (versión 1)</span>${IC.download}</a></li>
              <li><a href="./documentos/calendarios-clase-2026-27-v2.pdf" target="_blank" rel="noopener"><span>Calendarios de clase por grupos (versión 2)</span>${IC.download}</a></li>
              <li><a href="./documentos/juntas-evaluacion-y-entrega-de-notas-26-27.pdf" target="_blank" rel="noopener"><span>Juntas de evaluación y entrega de notas</span>${IC.download}</a></li>
            </ul>
            <p class="small-note mt-20">De los calendarios de clase hay dos versiones muy parecidas; cuando se confirme la definitiva se retirará la otra. Cualquier cambio se comunicará por el canal de Telegram y en el tablón de anuncios.</p>
          </div>
        </div>
      </div>
    </section>`;
}

/* ---------- LIBROS DE TEXTO ---------- */
function pageLibros(main) {
  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Banco de libros</span>
        <h1>Libros de texto</h1>
        <p class="lede">${esc(LIBROS.intro)}</p>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x">
        <div class="split reveal">
          <div>
            <p class="h-label">${IC.book} Listado oficial 26/27</p>
            <p style="margin-top:0">Listado oficial de libros de texto de todos los ciclos formativos (FP Básica y Grado Medio), organizado por curso y materia.</p>
            <div class="mt-20">
              <a class="btn-primary" href="${LIBROS.listadoUrl}" target="_blank" rel="noopener">Abrir listado de libros ${IC.external}</a>
            </div>
          </div>
          <div>
            <p class="h-label">${IC.book} ${esc(LIBROS.normasIntro)}</p>
            <ul class="side-list" style="--x:0">
              ${LIBROS.normas.map((n) => `<li style="color:var(--ink);font-size:16.5px">${n}</li>`).join("")}
            </ul>
            <p style="margin:22px 0 10px"><strong>${esc(LIBROS.deterioroIntro)}</strong></p>
            <ul class="side-list">
              ${LIBROS.deterioro.map((n) => `<li>${esc(n)}</li>`).join("")}
            </ul>
            <ul class="side-list mt-20">
              ${LIBROS.normasFinal.map((n) => `<li style="color:var(--ink);font-size:16.5px;margin-bottom:14px">${n}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    </section>`;
}

/* ---------- ENCUESTAS ---------- */
function pageEncuestas(main, conProfesorado = false) {
  const visibles = ENCUESTAS.filter((g) => !g.oculto || conProfesorado);
  const groups = visibles.map(
    (g) => `
    <div style="border:1px solid var(--line);padding:36px 34px" class="reveal">
      <p class="h-label">${IC.clipboard} ${esc(g.grupo)}</p>
      <ul class="doc-list">
        ${g.items
          .map(
            (it) => `<li><a href="${it.url}" target="_blank" rel="noopener"><span>${esc(it.nombre)}</span>${IC.external}</a></li>`
          )
          .join("")}
      </ul>
    </div>`
  ).join("");

  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Participación</span>
        <h1>Encuestas de evaluación</h1>
        <p class="lede">La opinión de alumnado, familias, empresas y profesorado nos ayuda a mejorar. Las encuestas son anónimas y solo llevan unos minutos.</p>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x">
        <div class="encuestas-grid">${groups}</div>
        <p class="small-note mt-40">Los resultados se analizan en el Consejo Escolar y se incorporan al Plan de Mejora del centro. Gracias por participar.</p>
      </div>
    </section>`;
}

/* ---------- ALUMNOS (Telegram y Mirador) ---------- */
function pageTelegram(main) {
  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Comunicación directa</span>
        <h1>Alumnos</h1>
        <p class="lede">Telegram y Mirador son las dos herramientas que utilizamos para que conozcas la información del alumnado. Por Telegram recibirás al momento los avisos del centro: faltas de asistencia, fechas de matrícula, circulares y recordatorios. En Mirador, la plataforma oficial de la Consejería de Educación, puedes consultar en cualquier momento las calificaciones, la asistencia, los horarios y las tutorías de tu hijo o hija.</p>
        <nav class="subnav" aria-label="Apartados de la sección Telegram y Mirador">
          <a href="#tg-telegram">Telegram</a>
          <a href="#tg-mirador">Mirador</a>
        </nav>
      </div>
    </section>

    <section class="section-block" id="tg-telegram">
      <div class="container-x">
        <div class="grid-cards cols-3" style="margin-top:0">
          <div class="card reveal">
            <span style="color:var(--orange)">${IC.bell}</span>
            <h3>Telegram: faltas al instante</h3>
            <p>Telegram se usa <strong>solo para la comunicación de las faltas de asistencia al instante</strong>: en cuanto se registra una falta o un retraso, te llega el aviso al móvil.</p>
          </div>
          <div class="card reveal">
            <span style="color:var(--orange)">${IC.wa}</span>
            <h3>WhatsApp: todo lo demás</h3>
            <p>Para el resto de comunicaciones —avisos generales, circulares, fechas de matrícula y novedades— está la <strong>comunidad de WhatsApp</strong> del centro.</p>
          </div>
          <div class="card reveal">
            <span style="color:var(--orange)">${IC.shield}</span>
            <h3>Canales verificados</h3>
            <p>Telegram y la comunidad de WhatsApp son los únicos canales oficiales del centro. Desconfía de grupos no oficiales.</p>
          </div>
        </div>

        <div class="split mt-40 reveal">
          <div>
            <p class="h-label">${IC.send} Instala Telegram</p>
            <p style="margin-top:0"><strong>Las faltas de sus hijos e hijas se notificarán en el momento a través de la aplicación Telegram.</strong> Por ello es necesario que la tengan instalada y configurada en sus móviles.</p>
            <p>Descárgala gratis desde la tienda de tu teléfono:</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px">
              <a class="btn-primary" href="https://play.google.com/store/apps/details?id=org.telegram.messenger" target="_blank" rel="noopener">Google Play (Android) ${IC.external}</a>
              <a class="btn-outline" href="https://apps.apple.com/es/app/telegram-messenger/id686449807" target="_blank" rel="noopener">App Store (iPhone) ${IC.external}</a>
            </div>
          </div>
          <div>
            <p class="h-label">${IC.send} Configúrala la primera vez</p>
            <ol class="steps">
              <li>Escriba su número de teléfono.</li>
              <li>Escriba el nombre con el que quiere aparecer en el sistema.</li>
              <li>Siga los pasos que le indica la aplicación. Se tarda menos de un minuto.</li>
              <li>El último paso para recibir mensajes de faltas desde Plumier es la conexión con <strong>«EduCARM notifica bot»</strong>. Para ello debe:
                <ul>
                  <li>Entrar en Telegram.</li>
                  <li>Seleccionar <strong>Buscar</strong> (el icono de la lupa que hay arriba a la derecha).</li>
                  <li>Escribir las palabras <strong>«EduCARM notifica bot»</strong>. De las opciones que salgan, elegir la que NO salga «Suscriptores» y la que tiene el CARM de EduCARM en mayúsculas.</li>
                  <li>El sistema mostrará un pequeño mensaje y se iniciará el proceso de conexión.</li>
                  <li>Seguir las instrucciones que se le indican. Son muy sencillas.</li>
                  <li>Una vez finalizado, se podrán recibir notificaciones por faltas de asistencia y mensajes.</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>

        <div class="panel-box on-navy mt-40 reveal">
          <p class="kicker" style="color:var(--accent)">Comunidad de WhatsApp</p>
          <h2 style="font-size:clamp(28px,3.4vw,44px);margin:14px 0 0">Para todo lo demás, la comunidad</h2>
          <p style="max-width:44rem;margin:18px auto 0">Avisos generales, circulares, fechas de matrícula, actividades y novedades del centro: únete a la comunidad oficial de WhatsApp del centro.</p>
          <div class="mt-20" style="display:flex;justify-content:center;flex-wrap:wrap;gap:14px">
            <a class="btn-primary" href="https://chat.whatsapp.com/BWyeXucxNpE56mfNy9zI6r" target="_blank" rel="noopener">Unirme a la comunidad de WhatsApp ${IC.external}</a>
          </div>
          <p class="small-note mt-20">El enlace de Telegram se facilita en Secretaría y en las circulares de inicio de curso. Si aún no lo tienes, escríbenos a:</p>
          <div class="mt-20" style="display:flex;justify-content:center">${copyMail(CENTRO.email)}</div>
        </div>
      </div>
    </section>

    <!-- MIRADOR -->
    <section class="section-block last" id="tg-mirador">
      <div class="container-x">
        <div class="reveal">
          <p class="h-label">${IC.monitor} Plataforma oficial de la Consejería</p>
          <h2 class="section-title">Mirador Murciaeduca</h2>
          <p class="section-lede">Mirador Murciaeduca (del sistema Plumier XXI) es el portal oficial de la Consejería de Educación de la Región de Murcia. Sirve como canal de comunicación entre los centros educativos, el alumnado y sus familias, y permite consultar de forma centralizada:</p>
        </div>
        <div class="split mt-40 reveal">
          <div>
            <p class="h-label">${IC.target} Qué puedes consultar</p>
            <div class="kv-row"><span>Calificaciones</span><span class="kv-v">Notas y historial</span></div>
            <div class="kv-row"><span>Asistencia</span><span class="kv-v">Faltas y retrasos</span></div>
            <div class="kv-row"><span>Horarios</span><span class="kv-v">Clases y asignaturas</span></div>
            <div class="kv-row"><span>Tutorías</span><span class="kv-v">Contacto y citas</span></div>
            <p class="small-note mt-20">Calificaciones de las distintas evaluaciones e historial académico, registro de faltas y retrasos justificados o injustificados, distribución semanal de clases y contacto con el profesorado para gestionar citas de tutoría.</p>
          </div>
          <div>
            <p class="h-label">${IC.external} Acceso y tutoriales</p>
            <p style="margin-top:0">Entra en la plataforma con tu usuario (DNI o NIE) y la contraseña facilitada por el centro:</p>
            <div class="mt-20">
              <a class="btn-primary" href="https://mirador.murciaeduca.es/" target="_blank" rel="noopener">Entrar en Mirador ${IC.external}</a>
            </div>
            <p class="h-label mt-40">${IC.play} Tutoriales en vídeo</p>
            <ul class="doc-list">
              <li><a href="https://www.youtube.com/watch?v=LkzBeQ6FIcI" target="_blank" rel="noopener"><span>Mirador: cómo acceder a la plataforma</span>${IC.play}</a></li>
              <li><a href="https://www.youtube.com/watch?v=mu-8UH-N_zw" target="_blank" rel="noopener"><span>Mirador: olvidé la contraseña</span>${IC.play}</a></li>
            </ul>
            <p class="small-note mt-20">Si no recuerdas tu contraseña, el segundo vídeo te guía paso a paso para restablecerla. Para cualquier duda, escríbenos a ${CENTRO.email}.</p>
          </div>
        </div>
      </div>
    </section>`;

  // Anclas internas de la subnavegación (scroll suave sin cambiar el hash de ruta)
  main.querySelectorAll('.subnav a').forEach((a) => {
    a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const target = main.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ---------- NOTICIAS ---------- */
async function pageNoticias(main) {
  const noticias = await getNoticiasOrdenadas();
  const rows = noticias.length
    ? noticias
        .map(
          (n, i) => `
        <a class="news-row reveal" href="#/noticias/${esc(n.id)}">
          <span class="news-idx">${String(i + 1).padStart(2, "0")}</span>
          <span class="news-date">${esc(fechaES(n.fecha))}</span>
          <span>
            <span class="tag">${esc(n.categoria || "Centro")}</span>
            <h3 style="margin-top:10px">${esc(n.titulo)}</h3>
            <p>${esc(n.resumen)}</p>
          </span>
          <span aria-hidden="true" style="padding-top:10px">${IC.arrow}</span>
        </a>`
        )
        .join("")
    : `<p class="section-lede">No hay noticias publicadas todavía.</p>`;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x">
        <span class="section-badge">Actualidad</span>
        <h1>Noticias</h1>
        <p class="lede">Todas las novedades del centro: matrícula, actividades, convenios y vida escolar.</p>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x">
        <div class="news-list" style="margin-top:0">${rows}</div>
      </div>
    </section>`;
}

async function pageNoticiaDetalle(main, id) {
  const noticias = await getNoticiasOrdenadas();
  const n = noticias.find((x) => x.id === id);
  if (!n) {
    main.innerHTML = `
      <section class="page-hero"><div class="container-x">
        <span class="section-badge">Actualidad</span>
        <h1>Noticia no encontrada</h1>
        <p class="lede">La noticia que buscas no existe o ha sido eliminada.</p>
        <div class="mt-40"><a class="btn-outline" href="#/noticias">Volver a noticias ${IC.arrow}</a></div>
      </div></section>`;
    return;
  }
  const parrafos = String(n.contenido || "")
    .split(/\n+/)
    .filter(Boolean)
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");
  main.innerHTML = `
    <section class="page-hero">
      <div class="container-x news-detail">
        <span class="tag">${esc(n.categoria || "Centro")}</span>
        <h1>${esc(n.titulo)}</h1>
        <p class="lede">${esc(fechaES(n.fecha))}</p>
      </div>
    </section>
    <section class="section-block last">
      <div class="container-x news-detail">
        <div class="news-body">${parrafos}</div>
        ${n.imagen ? `<img src="${esc(n.imagen)}" alt="" style="margin-top:30px;border:1px solid var(--line)" />` : ""}
        ${n.enlace ? `<p class="mt-20"><a class="btn-outline" href="${esc(n.enlace)}" target="_blank" rel="noopener">Documento o enlace adjunto ${IC.external}</a></p>` : ""}
        <div class="mt-40"><a class="btn-outline" href="#/noticias">← Volver a noticias</a></div>
      </div>
    </section>`;
}

/* ---------- ADMIN (panel de noticias) ---------- */
async function sha256hex(texto) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function pageAdmin(main) {
  const isOk = sessionStorage.getItem("cfp_admin_ok") === "1";

  if (!isOk) {
    main.innerHTML = `
      <section class="page-hero"><div class="container-x">
        <span class="section-badge">Gestión</span>
        <h1>Panel de noticias</h1>
      </div></section>
      <section class="section-block last"><div class="container-x">
        <form class="form-box" id="login-form">
          <p style="margin-top:0;color:var(--muted)">Inicia sesión para gestionar las noticias del centro.</p>
          <label>Email <input type="email" id="adm-email" required autocomplete="username" /></label>
          <label>Contraseña <input type="password" id="adm-pass" required autocomplete="current-password" /></label>
          <p class="form-error" id="login-error" style="display:none">Credenciales incorrectas.</p>
          <button class="btn-primary mt-20" type="submit" style="width:100%;justify-content:center">Entrar</button>
        </form>
      </div></section>`;
    document.getElementById("login-form").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const e = document.getElementById("adm-email").value.trim().toLowerCase();
      const p = document.getElementById("adm-pass").value;
      const [he, hp] = await Promise.all([sha256hex(e), sha256hex(p)]);
      if (he === ADMIN_HASH_EMAIL && hp === ADMIN_HASH_PASS) {
        sessionStorage.setItem("cfp_admin_ok", "1");
        route();
      } else {
        document.getElementById("login-error").style.display = "block";
      }
    });
    return;
  }

  main.innerHTML = `
    <section class="page-hero"><div class="container-x">
      <span class="section-badge">Gestión</span>
      <h1>Panel de noticias</h1>
      <p class="lede"><strong>Cómo publicar:</strong> edita las noticias aquí y pulsa <strong>«Publicar en la web»</strong>: se guardan directamente en el sitio y en 1-2 minutos las ve todo el mundo, desde cualquier dispositivo. La primera vez te pedirá el token de GitHub (se guarda únicamente en este navegador, nunca en la web). Como alternativa, puedes pulsar «Descargar noticias.json» y subir el archivo a GitHub a mano (<strong>Add file → Upload files</strong>, reemplazando el anterior).</p>
      <p class="small-note">¿Un PDF o documento para descargar? Súbelo a Drive, compártelo con enlace público y pega ese enlace en el campo «Enlace» de la noticia.</p>
    </div></section>
    <section class="section-block last"><div class="container-x">
      <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
        <button class="btn-primary" id="btn-nueva">Nueva noticia</button>
        <button class="btn-primary" id="btn-publicar">Publicar en la web ${IC.upload || IC.external}</button>
        <button class="btn-outline" id="btn-descargar">Descargar noticias.json ${IC.download}</button>
        <button class="btn-outline" id="btn-reset">Restablecer desde la web</button>
        <button class="btn-outline" id="btn-salir" style="margin-left:auto">Cerrar sesión</button>
      </div>
      <p class="form-ok" id="adm-msg" style="display:none"></p>
      <p class="small-note" id="adm-borrador" style="display:none;color:#b3261e;font-weight:600">Tienes cambios sin publicar: solo los ves en este dispositivo. Pulsa «Publicar en la web» para compartirlos.</p>
      <form class="form-box mt-40" id="form-noticia" style="display:none;max-width:760px">
        <label>Título <input id="f-titulo" required /></label>
        <label>Resumen <input id="f-resumen" required /></label>
        <label>Contenido <textarea id="f-contenido" placeholder="Escribe aquí el contenido completo de la noticia. Usa saltos de línea para separar párrafos."></textarea></label>
        <label>Categoría <input id="f-categoria" placeholder="Centro, Admisión, FCT…" /></label>
        <label>Fecha <input id="f-fecha" type="date" required /></label>
        <label>Imagen (opcional) <input id="f-imagen" placeholder="URL de la imagen" /></label>
        <label>Enlace (opcional) <input id="f-enlace" placeholder="https://…" /></label>
        <div class="mt-20" style="display:flex;gap:12px">
          <button class="btn-primary" type="submit">Guardar</button>
          <button class="btn-outline" type="button" id="btn-cancelar">Cancelar</button>
        </div>
      </form>
      <div id="admin-list" class="mt-40"></div>
    </div></section>`;

  let editando = null;
  const form = document.getElementById("form-noticia");
  const msg = document.getElementById("adm-msg");
  const showMsg = (t) => {
    msg.textContent = t;
    msg.style.display = "block";
    setTimeout(() => (msg.style.display = "none"), 3500);
  };

  async function renderList() {
    const noticias = await getNoticiasOrdenadas();
    document.getElementById("admin-list").innerHTML = noticias.length
      ? noticias
          .map(
            (n) => `
        <div class="admin-row">
          <div>
            <strong>${esc(n.titulo)}</strong><br />
            <span class="small-note">${esc(fechaES(n.fecha))} · ${esc(n.categoria || "Centro")}</span>
          </div>
          <div style="display:flex;gap:10px">
            <button class="icon-btn" data-edit="${esc(n.id)}" aria-label="Editar">Editar</button>
            <button class="icon-btn" data-del="${esc(n.id)}" aria-label="Eliminar">Eliminar</button>
          </div>
        </div>`
          )
          .join("")
      : `<p class="small-note">No hay noticias aún. Pulsa «Nueva noticia» para crear la primera.</p>`;

    document.querySelectorAll("[data-edit]").forEach((b) =>
      b.addEventListener("click", async () => {
        const n = (await getNoticias()).find((x) => x.id === b.getAttribute("data-edit"));
        if (!n) return;
        editando = n.id;
        document.getElementById("f-titulo").value = n.titulo;
        document.getElementById("f-resumen").value = n.resumen;
        document.getElementById("f-contenido").value = n.contenido || "";
        document.getElementById("f-categoria").value = n.categoria || "";
        document.getElementById("f-fecha").value = n.fecha;
        document.getElementById("f-imagen").value = n.imagen || "";
        document.getElementById("f-enlace").value = n.enlace || "";
        form.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
    );
    document.querySelectorAll("[data-del]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm("¿Eliminar esta noticia?")) return;
        saveNoticias((await getNoticias()).filter((x) => x.id !== b.getAttribute("data-del")));
        showMsg("Noticia eliminada.");
        renderList();
      })
    );
  }

  document.getElementById("btn-nueva").addEventListener("click", () => {
    editando = null;
    form.reset();
    document.getElementById("f-fecha").value = new Date().toISOString().slice(0, 10);
    form.style.display = "block";
  });
  document.getElementById("btn-cancelar").addEventListener("click", () => (form.style.display = "none"));
  document.getElementById("btn-salir").addEventListener("click", () => {
    sessionStorage.removeItem("cfp_admin_ok");
    route();
  });
  document.getElementById("btn-reset").addEventListener("click", async () => {
    if (!confirm("Se descartarán los cambios locales y se cargarán las noticias publicadas en la web. ¿Continuar?")) return;
    localStorage.removeItem(LS_NOTICIAS);
    cacheNoticias = null;
    await getNoticias();
    showMsg("Noticias restablecidas desde la web.");
    renderList();
  });
  document.getElementById("btn-descargar").addEventListener("click", async () => {
    const noticias = await getNoticias();
    const blob = new Blob([JSON.stringify(noticias, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "noticias.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  // Publicar directamente en la web: commit de noticias.json vía API de GitHub.
  // El token se pide la primera vez y se guarda SOLO en el navegador del administrador.
  document.getElementById("btn-publicar").addEventListener("click", async () => {
    let token = localStorage.getItem("cfp_gh_token");
    if (!token) {
      token = prompt("Pega el token de GitHub (se guarda solo en este navegador, nunca en la web):");
      if (!token) return;
      localStorage.setItem("cfp_gh_token", token.trim());
    }
    const btn = document.getElementById("btn-publicar");
    btn.disabled = true;
    showMsg("Publicando…");
    try {
      const noticias = await getNoticias();
      const api = "https://api.github.com/repos/FpSalceda/fpsalceda.github.io/contents/noticias.json";
      const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
      const cur = await fetch(api, { headers });
      if (!cur.ok) throw new Error("HTTP " + cur.status);
      const { sha } = await cur.json();
      const content = btoa(unescape(encodeURIComponent(JSON.stringify(noticias, null, 2))));
      const put = await fetch(api, {
        method: "PUT",
        headers,
        body: JSON.stringify({ message: "Noticias actualizadas desde el panel web", content, sha }),
      });
      if (!put.ok) throw new Error("HTTP " + put.status);
      localStorage.removeItem(LS_NOTICIAS);
      cacheNoticias = null;
      showMsg("Publicado: en 1-2 minutos estará visible para todos los dispositivos.");
      renderList();
    } catch (e) {
      if (String(e.message).includes("401") || String(e.message).includes("403")) {
        localStorage.removeItem("cfp_gh_token");
        showMsg("Token no válido o sin permiso. Vuelve a intentarlo con el token correcto.");
      } else {
        showMsg("No se pudo publicar (" + e.message + "). Prueba de nuevo o usa la descarga manual.");
      }
    }
    btn.disabled = false;
  });
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const noticias = await getNoticias();
    const datos = {
      titulo: document.getElementById("f-titulo").value.trim(),
      resumen: document.getElementById("f-resumen").value.trim(),
      contenido: document.getElementById("f-contenido").value,
      categoria: document.getElementById("f-categoria").value.trim() || "Centro",
      fecha: document.getElementById("f-fecha").value,
      imagen: document.getElementById("f-imagen").value.trim() || undefined,
      enlace: document.getElementById("f-enlace").value.trim() || undefined,
    };
    if (editando) {
      saveNoticias(noticias.map((n) => (n.id === editando ? { ...n, ...datos } : n)));
      showMsg("Noticia actualizada correctamente.");
    } else {
      saveNoticias([{ ...datos, id: `n-${Date.now()}` }, ...noticias]);
      showMsg("Noticia guardada correctamente.");
    }
    editando = null;
    form.style.display = "none";
    renderList();
  });

  renderList();

  // Aviso si hay un borrador local sin publicar
  document.getElementById("adm-borrador").style.display = noticiasLocal() ? "block" : "none";
}

/* ============================================================
   ROUTER + ARRANQUE
   ============================================================ */
const TITULOS = {
  "/": "CFP Ntra. Sra. de la Salceda — FP en Las Torres de Cotillas",
  "/centro": "El Centro — CFP Ntra. Sra. de la Salceda",
  "/estudios": "Estudios impartidos — CFP Ntra. Sra. de la Salceda",
  "/secretaria": "Secretaría — CFP Ntra. Sra. de la Salceda",
  "/horario-calendario": "Horario y calendario — CFP Ntra. Sra. de la Salceda",
  "/libros-de-texto": "Libros de texto — CFP Ntra. Sra. de la Salceda",
  "/encuestas": "Encuestas de evaluación — CFP Ntra. Sra. de la Salceda",
  "/encuestasp": "Encuestas de evaluación — CFP Ntra. Sra. de la Salceda",
  "/telegram": "Alumnos — CFP Ntra. Sra. de la Salceda",
  "/noticias": "Noticias — CFP Ntra. Sra. de la Salceda",
  "/admin": "Panel de noticias — CFP Ntra. Sra. de la Salceda",
};

function currentRoute() {
  const h = location.hash.replace(/^#/, "");
  return h || "/";
}

async function route() {
  const path = currentPath();
  const main = document.getElementById("page");

  let active = null;
  const isHome = path === "/" || path === "";

  if (isHome) {
    await pageHome(main);
  } else if (path === "/centro") {
    active = "/centro";
    pageCentro(main);
  } else if (path === "/estudios") {
    active = "/estudios";
    pageEstudios(main);
  } else if (path === "/secretaria") {
    active = "/secretaria";
    pageSecretaria(main);
  } else if (path === "/horario-calendario") {
    active = "/horario-calendario";
    pageHorario(main);
  } else if (path === "/libros-de-texto") {
    active = "/libros-de-texto";
    pageLibros(main);
  } else if (path === "/encuestas" || path === "/encuestasp") {
    active = "/encuestas";
    pageEncuestas(main, path === "/encuestasp");
  } else if (path === "/telegram") {
    active = "/telegram";
    pageTelegram(main);
  } else if (path === "/noticias") {
    active = "/noticias";
    await pageNoticias(main);
  } else if (path.startsWith("/noticias/")) {
    active = "/noticias";
    await pageNoticiaDetalle(main, decodeURIComponent(path.slice("/noticias/".length)));
  } else if (path === "/admin") {
    pageAdmin(main);
  } else {
    location.hash = "#/";
    return;
  }

  renderHeader(active);
  renderSideBanner(isHome);
  document.body.classList.toggle("is-home", isHome);
  document.title = TITULOS[path] || TITULOS["/"];
  bindCopyButtons(document);
  bindReveals(main);
  window.scrollTo(0, 0);
}

function currentPath() {
  return currentRoute();
}

/* Barra de accesibilidad (ranbuch/accessibility — código abierto, MIT:
   https://github.com/ranbuch/accessibility — usada entre otros por Joomla!) */
function initAccessibility() {
  try {
    if (typeof Accessibility !== "undefined") {
      new Accessibility({
        textPixelMode: true,
        modules: { speechToText: false },
        language: { textToSpeechLang: "es-ES", speechToTextLang: "es-ES" },
        labels: {
          resetTitle: "Restablecer",
          closeTitle: "Cerrar",
          menuTitle: "Opciones de accesibilidad",
          increaseText: "aumentar tamaño del texto",
          decreaseText: "reducir tamaño del texto",
          increaseTextSpacing: "aumentar espacio entre letras",
          decreaseTextSpacing: "reducir espacio entre letras",
          invertColors: "invertir colores",
          grayHues: "escala de grises",
          bigCursor: "cursor grande",
          readingGuide: "guía de lectura",
          underlineLinks: "subrayar enlaces",
          textToSpeech: "lectura en voz alta",
          speechToText: "dictado por voz",
          disableAnimations: "desactivar animaciones",
          increaseLineHeight: "aumentar interlineado",
          decreaseLineHeight: "reducir interlineado",
          hotkeyPrefix: "Atajo: ",
        },
        customFunctions: [
          {
            id: "traducir",
            buttonText: "traducir la página (Google)",
            icon: "🌐",
            method: () => {
              window.open(
                "https://translate.google.com/translate?sl=es&tl=en&u=" + encodeURIComponent("https://fpsalceda.github.io/"),
                "_blank",
                "noopener"
              );
            },
          },
        ],
      });
    }
  } catch (e) {
    console.warn("Barra de accesibilidad no disponible:", e);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderSeasonBanner();
  renderTopbar();
  renderFooter();
  route();
  initAccessibility();
});
window.addEventListener("hashchange", route);
