// ===== Traducciones / Translations =====
const i18n = {
  es: {
    "meta.title": "José Luis Cerna Huertas · Desarrollador Web",
    "meta.desc": "Portafolio de José Luis Cerna Huertas, desarrollador web full stack de Perú viviendo en Costa Rica.",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "hero.eyebrow": "<tu amigable desarrollador web del vecindario />",
    "hero.lead": "Desarrollador web full stack de Perú viviendo en Costa Rica. Construyo interfaces con React, Next.js y Angular, y APIs con Node.js, Express, Prisma y Python.",
    "hero.cta": "Ver proyectos",
    "about.title": "Sobre mí",
    "about.p1": "Soy un desarrollador web apasionado, originario de Perú y radicado en Costa Rica. Me gusta construir productos completos: desde la interfaz que usa la gente hasta la API y la base de datos que la sostienen.",
    "about.p2": "He trabajado en tiendas en línea, sistemas financieros para cooperativas, dashboards de estadísticas en tiempo real, apps móviles Android y herramientas de automatización en Python. También he participado en hackatones, donde disfruto llevar una idea a un prototipo funcional en poco tiempo.",
    "about.s1": "repos públicos",
    "about.s2": "demos en línea",
    "about.s3": "lenguajes",
    "skills.title": "Habilidades",
    "skills.db": "Bases de datos",
    "skills.mobile": "Móvil",
    "skills.tools": "Herramientas",
    "skills.design": "Diseño",
    "featured.title": "Proyectos destacados",
    "p.glance.k": "Web · Tiempo real",
    "p.glance.d": "Aplicación que visualiza en tiempo real las estadísticas de los jugadores de un equipo de videojuegos, para entender el rendimiento de un vistazo y tomar decisiones estratégicas durante la partida.",
    "p.icell.d": "Tienda en línea de celulares. Frontend en Next.js (con una versión previa en React) y backend propio en TypeScript con Express, Prisma y Docker.",
    "p.doreads.k": "Full stack · Proyecto en equipo",
    "p.doreads.d": "Aplicación colaborativa con frontend en React y una API en TypeScript con Express y Prisma, que incluye linter, pruebas y contenedor Docker.",
    "p.nikao.k": "Sitio web · Landing",
    "p.nikao.d": "Sitio web de Nikao, una tienda para contratar servicios de desarrollo de páginas web. Maquetado con HTML, SCSS y JavaScript.",
    "p.python.k": "Automatización · Python",
    "p.python.d": "Herramienta que automatiza la edición de videos combinando clips de fondo con publicaciones de Reddit, y los sube a Instagram Reels y TikTok.",
    "p.coop.v": "Cooperativa API",
    "p.coop.d": "API RESTful para el backoffice financiero de una cooperativa del sector educación, complementada con reportes contables automatizados en Python y gráficos con PyPlot.",
    "tag.automation": "Automatización",
    "link.code": "Código ↗",
    "link.reports": "Reportes ↗",
    "link.codeSmall": "código ↗",
    "more.title": "Más proyectos",
    "filter.all": "Todos",
    "filter.mobile": "Móvil",
    "contact.title": "Contacto",
    "contact.lead": "¿Tienes un proyecto en mente o una oportunidad laboral? Escríbeme, me encantaría conversar.",
    "footer": "Hecho con HTML, CSS y JS",
  },
  en: {
    "meta.title": "José Luis Cerna Huertas · Web Developer",
    "meta.desc": "Portfolio of José Luis Cerna Huertas, a full stack web developer from Peru living in Costa Rica.",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.eyebrow": "<your friendly neighborhood web developer />",
    "hero.lead": "Full stack web developer from Peru living in Costa Rica. I build interfaces with React, Next.js and Angular, and APIs with Node.js, Express, Prisma and Python.",
    "hero.cta": "View projects",
    "about.title": "About me",
    "about.p1": "I'm a passionate web developer, originally from Peru and based in Costa Rica. I enjoy building complete products: from the interface people use to the API and database that power it.",
    "about.p2": "I've worked on online stores, financial systems for cooperatives, real-time stats dashboards, Android mobile apps and Python automation tools. I've also taken part in hackathons, where I love turning an idea into a working prototype in a short time.",
    "about.s1": "public repos",
    "about.s2": "live demos",
    "about.s3": "languages",
    "skills.title": "Skills",
    "skills.db": "Databases",
    "skills.mobile": "Mobile",
    "skills.tools": "Tools",
    "skills.design": "Design",
    "featured.title": "Featured projects",
    "p.glance.k": "Web · Real time",
    "p.glance.d": "App that visualizes a gaming team's player stats in real time, so you can understand performance at a glance and make strategic decisions mid-game.",
    "p.icell.d": "Online phone store. Next.js frontend (with an earlier React version) and a custom TypeScript backend built with Express, Prisma and Docker.",
    "p.doreads.k": "Full stack · Team project",
    "p.doreads.d": "Collaborative app with a React frontend and a TypeScript API built with Express and Prisma, including linting, tests and a Docker container.",
    "p.nikao.k": "Website · Landing",
    "p.nikao.d": "Website for Nikao, a store for hiring web development services. Built with HTML, SCSS and JavaScript.",
    "p.python.k": "Automation · Python",
    "p.python.d": "Tool that automates video editing by combining background clips with Reddit posts, then uploads them to Instagram Reels and TikTok.",
    "p.coop.v": "Cooperative API",
    "p.coop.d": "RESTful API for the financial back office of an education-sector cooperative, plus automated Python accounting reports with PyPlot charts.",
    "tag.automation": "Automation",
    "link.code": "Code ↗",
    "link.reports": "Reports ↗",
    "link.codeSmall": "code ↗",
    "more.title": "More projects",
    "filter.all": "All",
    "filter.mobile": "Mobile",
    "contact.title": "Contact",
    "contact.lead": "Have a project in mind or a job opportunity? Reach out, I'd love to talk.",
    "footer": "Built with HTML, CSS & JS",
  },
};

// ===== Proyectos adicionales / More projects =====
const repos = [
  { name: "to-do-list-angular", title: { es: "Lista de tareas", en: "To-Do List" }, desc: { es: "Lista de tareas construida con Angular 16.", en: "Task list app built with Angular 16." }, lang: "TypeScript", cat: "web", demo: "https://to-do-list-16.netlify.app" },
  { name: "reservas", title: { es: "Reservas", en: "Bookings" }, desc: { es: "Aplicación en React para gestionar reservas.", en: "React app for managing bookings." }, lang: "JavaScript", cat: "web" },
  { name: "icell-store-frontend-React", title: { es: "iCell Store (React)", en: "iCell Store (React)" }, desc: { es: "Primera versión del frontend de iCell Store en React.", en: "First version of the iCell Store frontend, built in React." }, lang: "JavaScript", cat: "web" },
  { name: "modal-hackaton", title: { es: "Modal Hackatón", en: "Hackathon Modal" }, desc: { es: "Componente modal en React desarrollado durante una hackatón.", en: "React modal component built during a hackathon." }, lang: "CSS", cat: "web" },
  { name: "financeyourlife", title: { es: "Finance Your Life", en: "Finance Your Life" }, desc: { es: "Proyecto en JavaScript enfocado en finanzas personales.", en: "JavaScript project focused on personal finance." }, lang: "JavaScript", cat: "web" },
  { name: "imgbox", title: { es: "ImgBox API", en: "ImgBox API" }, desc: { es: "API en Express + TypeScript + Prisma con arquitectura de servicios y controladores.", en: "Express + TypeScript + Prisma API with a services/controllers architecture." }, lang: "TypeScript", cat: "api" },
  { name: "apipulperia", title: { es: "API Pulpería", en: "Pulpería API" }, desc: { es: "API REST para una app de pulpería con Express y Prisma.", en: "REST API for a corner-store app, built with Express and Prisma." }, lang: "JavaScript", cat: "api" },
  { name: "api-fake-hackaton", title: { es: "API Fake Hackatón", en: "Hackathon Fake API" }, desc: { es: "API de datos de prueba creada para una hackatón.", en: "Mock data API created for a hackathon." }, lang: "JavaScript", cat: "api" },
  { name: "apisistemabancariopython", title: { es: "Sistema Bancario", en: "Banking System" }, desc: { es: "API de un sistema bancario escrita en Python.", en: "Banking system API written in Python." }, lang: "Python", cat: "python" },
  { name: "boilerplate-npm", title: { es: "Boilerplate npm", en: "npm Boilerplate" }, desc: { es: "Plantilla base para proyectos de Node.js.", en: "Starter template for Node.js projects." }, lang: "JavaScript", cat: "api" },
  { name: "pizza_hut_app", title: { es: "App de pedidos de pizza", en: "Pizza Ordering App" }, desc: { es: "App Android en Java para ver el menú, personalizar pizzas y hacer pedidos (proyecto universitario).", en: "Android app in Java to browse the menu, customize pizzas and place orders (university project)." }, lang: "Java", cat: "mobile" },
  { name: "pacman-s-calculator", title: { es: "Pacman's Calculator", en: "Pacman's Calculator" }, desc: { es: "Calculadora Android en Kotlin con interfaz inspirada en los videojuegos arcade.", en: "Android calculator in Kotlin with an arcade-inspired interface." }, lang: "Kotlin", cat: "mobile" },
  { name: "trabajocolab", title: { es: "Reportes contables", en: "Accounting Reports" }, desc: { es: "Automatización de reportes y gráficos con PyPlot para una cooperativa.", en: "Automated reports and PyPlot charts for a cooperative." }, lang: "Python", cat: "python" },
];

const langColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Kotlin: "#A97BFF",
  CSS: "#663399",
};

const grid = document.getElementById("repo-grid");
let currentFilter = "all";

function renderRepos(lang) {
  const t = i18n[lang];
  grid.innerHTML = repos.map((r) => `
    <article class="repo reveal visible${currentFilter !== "all" && r.cat !== currentFilter ? " hidden" : ""}" data-cat="${r.cat}">
      <div class="repo-top mono">
        <span>📁</span>
        <span>${r.demo ? `<a href="${r.demo}" target="_blank" rel="noopener">demo ↗</a> · ` : ""}<a href="https://github.com/luisc68/${r.name}" target="_blank" rel="noopener">${t["link.codeSmall"]}</a></span>
      </div>
      <h3>${r.title[lang]}</h3>
      <p>${r.desc[lang]}</p>
      <div class="repo-lang mono"><span class="dot" style="background:${langColors[r.lang] || "#888"}"></span>${r.lang}</div>
    </article>`).join("");
}

// ===== Cambio de idioma / Language switch =====
function setLanguage(lang) {
  const t = i18n[lang];
  document.documentElement.lang = lang;
  document.title = t["meta.title"];
  document.querySelector('meta[name="description"]').setAttribute("content", t["meta.desc"]);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  renderRepos(lang);
  localStorage.setItem("lang", lang);
}

document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => setLanguage(b.dataset.lang));
});

// Inglés por defecto; el usuario puede cambiar a español / English by default
const savedLang = localStorage.getItem("lang");
setLanguage(i18n[savedLang] ? savedLang : "en");

// ===== Filtros / Filters =====
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".repo").forEach((card) => {
      card.classList.toggle("hidden", currentFilter !== "all" && card.dataset.cat !== currentFilter);
    });
  });
});

// ===== Animación al hacer scroll / Scroll reveal =====
document.querySelectorAll(".section-head, .skill-card, .project, .about-grid").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// ===== Telarañas / Spider webs =====
function webPaths(size, spokes, rings, sag = 0.18) {
  const c = size / 2, r = size / 2 - 2;
  const angles = Array.from({ length: spokes }, (_, i) => (i / spokes) * Math.PI * 2 + (i % 2 ? 0.08 : -0.05));
  let d = "";
  angles.forEach((a) => { d += `M${c} ${c}L${c + Math.cos(a) * r} ${c + Math.sin(a) * r}`; });
  for (let k = 1; k <= rings; k++) {
    const rr = (r * k) / rings;
    angles.forEach((a, i) => {
      const b = angles[(i + 1) % spokes];
      const x1 = c + Math.cos(a) * rr, y1 = c + Math.sin(a) * rr;
      const x2 = c + Math.cos(b) * rr, y2 = c + Math.sin(b) * rr;
      const mid = (a + (b < a ? b + Math.PI * 2 : b)) / 2;
      const cr = rr * (1 - sag);
      d += `M${x1} ${y1}Q${c + Math.cos(mid) * cr} ${c + Math.sin(mid) * cr} ${x2} ${y2}`;
    });
  }
  return d;
}
document.querySelectorAll("svg[data-web]").forEach((svg) => {
  const [spokes, rings] = svg.dataset.web.split(",").map(Number);
  svg.setAttribute("viewBox", "0 0 400 400");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `<path d="${webPaths(400, spokes, rings)}"/>`;
});

// ===== ¡Thwip! al hacer clic / web burst on click =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const burst = webPaths(120, 8, 3, 0.25);
document.addEventListener("click", (e) => {
  if (reduceMotion || e.target.closest("a, button")) return;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "thwip");
  svg.setAttribute("viewBox", "0 0 120 120");
  svg.innerHTML = `<path d="${burst}"/>`;
  svg.style.left = e.clientX + "px";
  svg.style.top = e.clientY + "px";
  const word = document.createElement("span");
  word.className = "thwip-word";
  word.textContent = "THWIP!";
  word.style.left = e.clientX + "px";
  word.style.top = e.clientY + "px";
  document.body.append(svg, word);
  setTimeout(() => { svg.remove(); word.remove(); }, 750);
});

// ===== Araña colgante / Hanging spider =====
const spider = document.getElementById("spider");
const thread = spider.querySelector(".thread");
function updateThread() {
  const max = document.documentElement.scrollHeight - innerHeight || 1;
  const pct = scrollY / max;
  thread.style.height = 60 + pct * (innerHeight * 0.55) + "px";
}
addEventListener("scroll", updateThread, { passive: true });
updateThread();
spider.addEventListener("click", (e) => {
  e.stopPropagation();
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});
