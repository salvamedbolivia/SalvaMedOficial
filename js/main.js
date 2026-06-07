/* ==========================================================================
   SalvaMed - Script de Comportamiento e Interactividad
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --- MENU MOVIL ---
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // --- EFECTO SCROLL EN HEADER ---
  const header = document.querySelector(".header");
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  // Ejecutar al inicio por si ya está scrollado
  handleScroll();

  // --- ANIMACION DE ELEMENTOS AL HACER SCROLL (REVEAL) ---
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  if (revealElements.length > 0) {
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Dejar de observar una vez que se ha mostrado
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
      revealOnScroll.observe(element);
    });
  }

  // --- INTERACTIVIDAD DE PASOS (MOCKUP INTERACTIVO) ---
  const stepItems = document.querySelectorAll(".step-item");
  const mockupScreen = document.querySelector(".visual-screen");
  const heroMockupScreen = document.querySelector(".hero .mockup-screen");

  // Ruta de imágenes correspondientes a cada paso
  const stepImages = {
    1: "assets/images/welcome_screen.png", // Bienvenidos
    2: "assets/images/chat_screen.png", // Tu Historial Seguro
    3: "assets/images/dashboard_screen.png"  // Impulsa tu bienestar
  };

  if (stepItems.length > 0 && mockupScreen) {
    // Inicializar con la primera imagen
    mockupScreen.style.backgroundImage = `url('${stepImages[1]}')`;

    stepItems.forEach(item => {
      const activateStep = () => {
        // Quitar clase activa de todos los pasos
        stepItems.forEach(s => s.classList.remove("active"));
        // Activar el paso seleccionado
        item.classList.add("active");

        // Cambiar la imagen del mockup de la sección pasos
        const stepNum = item.getAttribute("data-step");
        if (stepImages[stepNum]) {
          mockupScreen.style.opacity = 0;
          setTimeout(() => {
            mockupScreen.style.backgroundImage = `url('${stepImages[stepNum]}')`;
            mockupScreen.style.opacity = 1;
          }, 300);

          // Sincronizar también la pantalla del Hero de forma sutil
          if (heroMockupScreen) {
            heroMockupScreen.style.opacity = 0.5;
            setTimeout(() => {
              heroMockupScreen.style.backgroundImage = `url('${stepImages[stepNum]}')`;
              heroMockupScreen.style.opacity = 1;
            }, 300);
          }
        }
      };

      // Activar por click
      item.addEventListener("click", activateStep);

      // Activar por hover para mayor dinamismo
      item.addEventListener("mouseenter", activateStep);
    });

    // Rotación automática cada 6 segundos si el cursor no está encima de la sección
    let autoRotateInterval;
    let currentStep = 1;
    const stepsSection = document.querySelector(".how-it-works");

    const startAutoRotation = () => {
      autoRotateInterval = setInterval(() => {
        currentStep = (currentStep % stepItems.length) + 1;
        const targetStep = document.querySelector(`.step-item[data-step="${currentStep}"]`);
        if (targetStep) {
          // Usamos clic interno silencioso para simular cambio
          // Evitamos forzar el foco de la pantalla
          stepItems.forEach(s => s.classList.remove("active"));
          targetStep.classList.add("active");

          const stepNum = targetStep.getAttribute("data-step");
          mockupScreen.style.opacity = 0;
          setTimeout(() => {
            mockupScreen.style.backgroundImage = `url('${stepImages[stepNum]}')`;
            mockupScreen.style.opacity = 1;
          }, 300);
        }
      }, 6000);
    };

    const stopAutoRotation = () => {
      clearInterval(autoRotateInterval);
    };

    if (stepsSection) {
      stepsSection.addEventListener("mouseenter", stopAutoRotation);
      stepsSection.addEventListener("mouseleave", startAutoRotation);
      startAutoRotation();
    }
  }

  // --- ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ) ---
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.parentElement;
      const faqAnswer = faqItem.querySelector(".faq-answer");
      const isExpanded = question.getAttribute("aria-expanded") === "true";

      // Cerrar los otros acordeones (comportamiento de acordeón simple)
      document.querySelectorAll(".faq-item").forEach((item) => {
        if (item !== faqItem) {
          item.classList.remove("active");
          item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          item.querySelector(".faq-answer").style.maxHeight = null;
        }
      });

      // Alternar el estado actual
      if (!isExpanded) {
        faqItem.classList.add("active");
        question.setAttribute("aria-expanded", "true");
        // Establecer max-height con un margen de seguridad de 10px para evitar cortes
        faqAnswer.style.maxHeight = (faqAnswer.scrollHeight + 10) + "px";
      } else {
        faqItem.classList.remove("active");
        question.setAttribute("aria-expanded", "false");
        faqAnswer.style.maxHeight = null;
      }
    });
  });
});
