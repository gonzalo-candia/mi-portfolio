
document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // NAVEGACIÓN SUAVE
  // =========================================

  const enlaces = document.querySelectorAll('a[href^="#"]');

  enlaces.forEach((enlace) => {

    enlace.addEventListener("click", (evento) => {

      const destino = enlace.getAttribute("href");

      if (!destino || destino === "#") return;

      const seccion = document.querySelector(destino);

      if (seccion) {

        evento.preventDefault();

        seccion.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  // =========================================
  // ANIMACIONES AL DESPLAZARSE
  // =========================================

  const elementos = document.querySelectorAll(
    "section, .project-card, .certificate-card, .tool-card"
  );

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver((entradas) => {

      entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);

        }

      });

    }, {
      threshold: 0.12
    });

    elementos.forEach((elemento) => {

      elemento.classList.add("aparecer");
      observador.observe(elemento);

    });

  }


  // =========================================
  // BOTÓN VOLVER ARRIBA
  // =========================================

  const botonArriba = document.querySelector("#volver-arriba");

  if (botonArriba) {

    window.addEventListener("scroll", () => {

      botonArriba.classList.toggle(
        "visible",
        window.scrollY > 400
      );

    });

    botonArriba.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  // =========================================
  // MENÚ MÓVIL
  // =========================================

  const botonMenu = document.querySelector("#boton-menu");
  const menu = document.querySelector("#menu-navegacion");

  if (botonMenu && menu) {

    botonMenu.addEventListener("click", () => {

      const abierto = menu.classList.toggle("active");

      botonMenu.setAttribute("aria-expanded", abierto);

    });

    menu.querySelectorAll("a").forEach((enlace) => {

      enlace.addEventListener("click", () => {

        menu.classList.remove("active");

        botonMenu.setAttribute("aria-expanded", "false");

      });

    });

  }


  // =========================================
  // AÑO AUTOMÁTICO DEL PIE DE PÁGINA
  // =========================================

  const anio = document.querySelector("#anio-actual");

  if (anio) {

    anio.textContent = new Date().getFullYear();

  }


  // =========================================
  // VISUALIZADOR DE CERTIFICADOS
  // =========================================

  const modalCertificado = document.querySelector("#certificate-modal");

  const imagenCertificado = document.querySelector("#modal-image");

  const tituloCertificado = document.querySelector("#modal-title");

  const enlaceVerificacion = document.querySelector("#modal-verify");

  const botonCerrarModal = document.querySelector("#modal-close");

  const botonesCertificados = document.querySelectorAll(
    ".certificate-button[data-image]"
  );


  const cerrarModalCertificado = () => {

    if (!modalCertificado) return;

    modalCertificado.classList.remove("active");

    modalCertificado.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

  };


  botonesCertificados.forEach((boton) => {

    boton.addEventListener("click", () => {

      if (
        !modalCertificado ||
        !imagenCertificado ||
        !enlaceVerificacion
      ) return;

      imagenCertificado.src = boton.dataset.image;

      imagenCertificado.alt =
        `Certificado de ${boton.dataset.title || "freeCodeCamp"}`;

      if (tituloCertificado) {

        tituloCertificado.textContent =
          boton.dataset.title || "Certificación freeCodeCamp";

      }

      enlaceVerificacion.href = boton.dataset.verify;

      modalCertificado.classList.add("active");

      modalCertificado.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";

      if (botonCerrarModal) {

        botonCerrarModal.focus();

      }

    });

  });


  if (botonCerrarModal) {

    botonCerrarModal.addEventListener(
      "click",
      cerrarModalCertificado
    );

  }


  if (modalCertificado) {

    modalCertificado.addEventListener("click", (evento) => {

      if (evento.target === modalCertificado) {

        cerrarModalCertificado();

      }

    });

  }


  document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

      cerrarModalCertificado();

    }

  });

});

