// Auto year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal using IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Custom cursor logic
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  cursorDot.style.left = x + "px";
  cursorDot.style.top = y + "px";
  cursorOutline.style.left = x + "px";
  cursorOutline.style.top = y + "px";
});

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll(
  "a, button, .project-card, .skill-card, .floating-chip, .hero-visual, .edu-card"
);

hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.classList.add("cursor-hover");
  });
  el.addEventListener("mouseleave", () => {
    cursorOutline.classList.remove("cursor-hover");
  });
});

// Click animation
window.addEventListener("mousedown", () => {
  cursorOutline.classList.add("cursor-click");
});

window.addEventListener("mouseup", () => {
  cursorOutline.classList.remove("cursor-click");
});

// Scroll animation on cursor
let scrollTimeout;
window.addEventListener("scroll", () => {
  cursorOutline.classList.add("cursor-scroll");
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    cursorOutline.classList.remove("cursor-scroll");
  }, 250);
});

// 🔍 POINTER-BASED ZOOM EFFECT
const zoomTargets = document.querySelectorAll(".zoom-target");

zoomTargets.forEach((el) => {
  const existingTransition = window.getComputedStyle(el).transition;
  if (!existingTransition.includes("transform")) {
    el.style.transition =
      (existingTransition ? existingTransition + ", " : "") +
      "transform 0.25s ease";
  }

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.transformOrigin = `${x}% ${y}%`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transformOrigin = "50% 50%";
  });
});
