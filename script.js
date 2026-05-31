const body = document.body;
const progress = document.querySelector(".progress");
const cursor = document.querySelector(".cursor-dot");
const menuButton = document.querySelector(".menu-toggle");
const mobilePanel = document.querySelector(".mobile-panel");
const revealItems = document.querySelectorAll("[data-reveal]");
const counters = document.querySelectorAll("[data-count]");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  progress.style.width = `${progressWidth}%`;

  if (!prefersReducedMotion) {
    document.documentElement.style.setProperty("--hero-shift", `${scrollTop * 0.18}px`);
  }
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

if (cursor && !prefersReducedMotion) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
  });

  document.querySelectorAll("a, button, input, select, textarea").forEach((item) => {
    item.addEventListener("pointerenter", () => {
      cursor.style.width = "34px";
      cursor.style.height = "34px";
      cursor.style.background = "rgba(214, 169, 93, 0.12)";
    });
    item.addEventListener("pointerleave", () => {
      cursor.style.width = "14px";
      cursor.style.height = "14px";
      cursor.style.background = "rgba(214, 169, 93, 0.3)";
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(item);
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = prefersReducedMotion ? 1 : 1400;
      const start = performance.now();

      function tick(now) {
        const progressValue = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        counter.textContent = Math.round(target * eased);

        if (progressValue < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

function closeMenu() {
  body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobilePanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name") || "there";
  formNote.textContent = `Thanks, ${name}. Your cinematic brief is ready for review.`;
  contactForm.reset();
});
