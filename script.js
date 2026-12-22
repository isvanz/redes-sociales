/* ISVANZ — animaciones sutiles y responsive */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Activa los estilos de entrada solo cuando JavaScript está disponible.
  document.documentElement.classList.add("js");

  const startAnimations = () => {
    const profile = document.querySelector(".profile");
    const cards = [...document.querySelectorAll(".link-card")];
    const animatedItems = [profile, ...cards].filter(Boolean);

    if (reduceMotion) {
      animatedItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    // Entrada progresiva: marca, subtítulo y enlaces.
    cards.forEach((card, index) => {
      card.style.setProperty("--enter-delay", `${Math.min(index * 85, 425)}ms`);
    });

    if (!("IntersectionObserver" in window)) {
      animatedItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -24px 0px"
    });

    animatedItems.forEach((item) => observer.observe(item));

    // Brillo muy discreto que sigue el puntero en escritorio.
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      cards.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        });

        card.addEventListener("pointerleave", () => {
          card.style.removeProperty("--pointer-x");
          card.style.removeProperty("--pointer-y");
        });
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAnimations, { once: true });
  } else {
    startAnimations();
  }
})();
