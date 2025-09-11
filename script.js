// Ativa GSAP + ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animação Hero (fade + subida)
gsap.from(".hero h1", { 
  y: 50, 
  opacity: 0, 
  duration: 1.5 
});
gsap.from(".hero p", { 
  y: 50, 
  opacity: 0, 
  delay: 0.5, 
  duration: 1.5 
});
gsap.from(".hero .btn", { 
  scale: 0.8, 
  opacity: 0, 
  delay: 1, 
  duration: 1 
});

// Scroll Animations
gsap.utils.toArray("section").forEach((sec) => {
  gsap.from(sec.querySelector("h2"), {
    scrollTrigger: {
      trigger: sec,
      start: "top 80%",
    },
    y: 30,
    opacity: 0,
    duration: 1
  });

  gsap.from(sec.querySelectorAll("p, .card, .diferenciais div, .voce-e p"), {
    scrollTrigger: {
      trigger: sec,
      start: "top 70%",
    },
    y: 30,
    opacity: 0,
    stagger: 0.2,
    duration: 1
  });
});
gsap.registerPlugin(ScrollTrigger);

// Animação cards da seção About
gsap.utils.toArray("#about .grid > div").forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: i * 0.2,
      scrollTrigger: {
        trigger: card,
        start: "top 80%",
      }
    }
  );
});

// Animação cards da seção Aluno
gsap.utils.toArray(".aluno-grid > div").forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: i * 0.2,
      scrollTrigger: {
        trigger: card,
        start: "top 80%",
      }
    }
  );
});

// Opcional: animação hero
gsap.from(".hero h1", { opacity: 0, y: -50, duration: 1 });
gsap.from(".hero p", { opacity: 0, y: 20, duration: 1, delay: 0.3 });
gsap.from(".hero .btn", { opacity: 0, y: 20, duration: 1, delay: 0.6 });

