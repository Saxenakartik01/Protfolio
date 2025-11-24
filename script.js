// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length > 1) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: "smooth", block: "start" });
      closeMobile();
    }
  });
});

// Active link on scroll
const sections = Array.from(document.querySelectorAll("main section"));
const navLinks = Array.from(document.querySelectorAll("header nav a"));
const mobLinks = Array.from(document.querySelectorAll("#mobMenu a"));

function setActive(id) {
  [...navLinks, ...mobLinks].forEach(l =>
    l.classList.toggle("active", l.getAttribute("href") === ("#" + id))
  );
}

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setActive(entry.target.id);
      history.replaceState(null, "", "#" + entry.target.id);
    }
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 });

sections.forEach(s => io.observe(s));

// Back to top
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) toTop.classList.add("show");
  else toTop.classList.remove("show");
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Year
document.getElementById("yr").textContent = new Date().getFullYear();

// Typewriter effect
const typedEl = document.getElementById("typed");
const roles = ["Web Developer", "B.Tech CSE Student", "Front‑end Enthusiast", "UI Engineer"];
let rIdx = 0, cIdx = 0, erase = false;

function typeLoop() {
  const word = roles[rIdx];
  if (!erase) {
    cIdx++;
    if (cIdx >= word.length + 6) erase = true;
  } else {
    cIdx--;
    if (cIdx <= 0) { erase = false; rIdx = (rIdx + 1) % roles.length; }
  }
  typedEl.textContent =
    word.slice(0, Math.max(0, Math.min(cIdx, word.length))) + (erase ? "" : "|");
  setTimeout(typeLoop, erase ? 60 : 90);
}
typeLoop();

// Theme toggle (light/dark)
const toggle = document.getElementById("themeToggle");
let dark = true;
toggle.addEventListener("click", () => {
  dark = !dark;
  document.documentElement.style.setProperty('--bg', dark ? '#070b12' : '#f7f9ff');
  document.documentElement.style.setProperty('--bg2', dark ? '#0a0f17' : '#eef3ff');
  document.documentElement.style.setProperty('--card', dark ? '#0f1624' : '#ffffff');
  document.documentElement.style.setProperty('--text', dark ? '#eaf2ff' : '#0a1020');
  document.documentElement.style.setProperty('--muted', dark ? '#a9b6d3' : '#5a6a8a');
  document.body.style.background =
    dark
      ? 'radial-gradient(1200px 600px at -10% -10%, rgba(122,162,255,.12), transparent 60%), radial-gradient(1200px 600px at 110% 10%, rgba(108,246,228,.12), transparent 60%), linear-gradient(180deg, var(--bg), var(--bg2) 60%, #060a10)'
      : 'radial-gradient(1200px 600px at -10% -10%, rgba(122,162,255,.12), transparent 60%), radial-gradient(1200px 600px at 110% 10%, rgba(108,246,228,.12), transparent 60%), linear-gradient(180deg, #f7f9ff, #eef3ff 60%, #eaf0ff)';
});

// Mobile menu
const hamb = document.getElementById("hamb");
const mobMenu = document.getElementById("mobMenu");
function closeMobile() { mobMenu.style.display = "none"; }

hamb.addEventListener("click", () => {
  mobMenu.style.display = mobMenu.style.display === "none" ? "block" : "none";
});

document.querySelectorAll("#mobMenu a").forEach(a =>
  a.addEventListener("click", closeMobile)
);