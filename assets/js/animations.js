document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // 1️⃣ Header Animation (Desktop + Mobile)
  // =========================
  // Animate nav links
  gsap.from(".nav-menu li", {
      opacity: 0,
      y: -20,
      duration: 0.8,
      stagger: 0.1,
      delay: 0.5,
      ease: "power3.out"
  });

  // Animate logo
  gsap.from(".logo", {
      opacity: 0,
      y: -20,
      duration: 0.8,
      delay: 0.3,
      ease: "power3.out"
  });

  // Hamburger icon animation for mobile
  const hamburger = document.querySelector("#hamburger");
  if (hamburger) {
    gsap.from(hamburger, {
      opacity: 0,
      y: -20,
      duration: 0.8,
      delay: 0.5,
      ease: "power3.out"
    });

    // Hamburger menu toggle animation
    hamburger.addEventListener("click", () => {
      const menu = document.querySelector(".nav-menu");
      if (!menu) return;

      if (menu.classList.contains("open")) {
        gsap.to(menu, { height: 0, opacity: 0, duration: 0.5, ease: "power2.inOut" });
        menu.classList.remove("open");
      } else {
        gsap.set(menu, { height: "auto" });
        gsap.from(menu, { height: 0, opacity: 0, duration: 0.5, ease: "power2.inOut" });
        menu.classList.add("open");

        // Optional: stagger mobile menu links when opening
        gsap.from(".nav-menu li", {
          opacity: 0,
          x: -20,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    });
  }

  // =========================
  // 2️⃣ Hero Section Animation
  // =========================
  gsap.from(".hero-text-overlay h1", { 
      opacity: 0, 
      y: -50, 
      duration: 1, 
      delay: 0.5, 
      ease: "power3.out"
  });
  gsap.from(".hero-text-overlay p", { 
      opacity: 0, 
      y: 50, 
      duration: 1, 
      delay: 1, 
      ease: "power3.out"
  });
  gsap.from(".hero-text-overlay .btn", { 
      opacity: 0, 
      scale: 0.8, 
      duration: 0.8, 
      delay: 1.5, 
      ease: "back.out(1.7)"
  });

  // =========================
  // 3️⃣ Scroll-triggered Animations
  // =========================
  gsap.utils.toArray(".about-teaser, .what-we-do, .why-choose-us, .blog-teaser").forEach(section => {
      gsap.from(section, {
          scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none none"
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out"
      });
  });

  // =========================
  // 4️⃣ Service Cards Hover
  // =========================
  gsap.utils.toArray(".service-card").forEach(card => {
      card.addEventListener("mouseenter", () => {
          gsap.to(card.querySelector("h3"), { scale: 1.1, duration: 0.3 });
          gsap.to(card.querySelector("p"), { opacity: 1, duration: 0.3 });
      });
      card.addEventListener("mouseleave", () => {
          gsap.to(card.querySelector("h3"), { scale: 1, duration: 0.3 });
          gsap.to(card.querySelector("p"), { opacity: 0.8, duration: 0.3 });
      });
  });

  // =========================
  // 5️⃣ Blog Cards Hover
  // =========================
  gsap.utils.toArray(".blog-card").forEach(card => {
      card.addEventListener("mouseenter", () => {
          gsap.to(card, { y: -10, boxShadow: "0 10px 20px rgba(0,0,0,0.2)", duration: 0.3 });
      });
      card.addEventListener("mouseleave", () => {
          gsap.to(card, { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)", duration: 0.3 });
      });
  });

});