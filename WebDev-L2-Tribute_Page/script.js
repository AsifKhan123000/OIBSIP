
/* ======================================
   ADA LOVELACE — INTERACTION CONTROLLER
====================================== */

document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// 1. TIMELINE REVEAL ANIMATIONS
const events = document.querySelectorAll(".event");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  events.forEach((event) => {
    observer.observe(event);
  });
} else {
  events.forEach((event) => {
    event.classList.add("in");
  });
}

// 2. PORTRAIT INTERACTION
const portrait = document.querySelector("#portrait");
const portraitFrame = document.querySelector(".portrait-frame");

if (portrait && portraitFrame && !reducedMotion) {
  portraitFrame.addEventListener("pointermove", (event) => {
    const rect = portraitFrame.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    portraitFrame.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  portraitFrame.addEventListener("pointerleave", () => {
    portraitFrame.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

// 3. IMAGE LOADING CHECK
if (portrait) {
  portrait.addEventListener("error", () => {
    console.warn("Ada portrait could not be loaded.");
  });

  portrait.addEventListener("load", () => {
    console.log("Ada portrait loaded successfully.");
  });
}

// 4. NAVIGATION SCROLL
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  });
});

// 5. INITIALIZATION CHECK
window.addEventListener("load", () => {
  console.log("--------------------------------");
  console.log("ADA LOVELACE TRIBUTE PAGE");
  console.log("Interaction controller loaded.");
  console.log("Cinematic engine: scene.js");
  console.log("--------------------------------");
});
