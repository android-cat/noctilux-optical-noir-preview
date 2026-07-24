const PREVIEW_CODE = "NOCTILUX-PREVIEW";
const STORAGE_KEY = "noctilux-preview-ok";

const gate = document.getElementById("gate");
const site = document.getElementById("site");
const form = document.getElementById("gate-form");
const error = document.getElementById("gate-error");
const year = document.getElementById("year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

function unlock() {
  sessionStorage.setItem(STORAGE_KEY, "1");
  gate.hidden = true;
  site.hidden = false;
  document.body.classList.add("is-unlocked");
  requestAnimationFrame(initParallax);
}

function initParallax() {
  const layers = document.querySelectorAll("[data-parallax]");
  if (!layers.length) return;

  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  let raf = 0;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  function paint() {
    tx += (mx - tx) * 0.08;
    ty += (my - ty) * 0.08;

    layers.forEach((el) => {
      const depth = Number(el.getAttribute("data-parallax") || 0);
      const x = tx * depth * 40;
      const y = ty * depth * 40;
      if (el.classList.contains("hero__aperture")) {
        el.style.transform = `translate(calc(-50% + ${x}px), calc(-52% + ${y}px))`;
      } else {
        el.style.transform = `translate(${x}px, ${y}px)`;
      }
    });

    raf = requestAnimationFrame(paint);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mx = nx;
      my = ny;
    },
    { passive: true }
  );

  raf = requestAnimationFrame(paint);

  window.addEventListener(
    "pagehide",
    () => {
      cancelAnimationFrame(raf);
    },
    { once: true }
  );
}

if (sessionStorage.getItem(STORAGE_KEY) === "1") {
  unlock();
} else {
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = new FormData(form).get("code");
    if (String(value || "").trim() === PREVIEW_CODE) {
      error.hidden = true;
      unlock();
    } else {
      error.hidden = false;
    }
  });
  document.getElementById("gate-code")?.focus();
}
