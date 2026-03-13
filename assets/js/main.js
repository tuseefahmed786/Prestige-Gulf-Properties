const yearNodes = document.querySelectorAll("[data-current-year]");
yearNodes.forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const topbar = document.querySelector(".topbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (topbar && navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    topbar.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      topbar.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
      navLinks.classList.remove("open");
      topbar.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const sliders = document.querySelectorAll(".ba-slider");
sliders.forEach((slider) => {
  const input = slider.querySelector(".ba-input");
  const after = slider.querySelector(".ba-after");
  const handle = slider.querySelector(".ba-handle");
  if (!input || !after || !handle) return;

  const update = () => {
    const value = Number(input.value);
    after.style.width = `${value}%`;
    handle.style.left = `${value}%`;
  };

  input.addEventListener("input", update);
  update();
});

const fadeItems = document.querySelectorAll(".card, .hero-card, .cta-panel");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 480, fill: "forwards", easing: "ease-out" }
        );
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

fadeItems.forEach((item) => observer.observe(item));
