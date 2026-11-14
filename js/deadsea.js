"use strict";
(() => {
  // src/i18n.ts
  var IDIOMAS = ["es", "en"];
  var IDIOMA_PREDETERMINADO = "es";
  var ES = {
    "meta.titulo": "DEADSEA \xB7 Turismo e Innovaci\xF3n",
    "meta.descripcion": "DEADSEA presenta conceptos innovadores de bienestar, tecnolog\xEDa y sustentabilidad en Tijuana, Guadalajara, Ciudad de M\xE9xico y Canc\xFAn.",
    "nav.conceptos": "Conceptos",
    "nav.enfoque": "Enfoque",
    "nav.presencia": "Presencia",
    "nav.contacto": "Contacto",
    "nav.idioma": "Idioma",
    "hero.kicker": "Turismo e Innovaci\xF3n",
    "hero.titulo_html": 'Conceptos que se <span class="brillo">viven</span>,<br>no que se explican.',
    "hero.texto": "DEADSEA re\xFAne y lleva a destino conceptos innovadores de bienestar, tecnolog\xEDa y sustentabilidad, pensados para el viajero y para la ciudad que lo recibe.",
    "hero.cta1": "Ver conceptos",
    "hero.cta2": "Hablemos",
    "hero.dato1": "ciudades",
    "hero.dato2": "conceptos",
    "hero.dato3": "idiomas",
    "chip.agua": "Agua",
    "chip.luz": "Luz",
    "chip.bienestar": "Bienestar",
    "conceptos.kicker": "Portafolio",
    "conceptos.titulo": "Conceptos innovadores",
    "conceptos.texto": "Cada concepto es independiente y tiene su propio equipo. DEADSEA los selecciona, los presenta y los acerca a los destinos donde tienen m\xE1s sentido.",
    "individuel.tag": "Bienestar \xB7 Ginebra \u2192 M\xE9xico",
    "individuel.texto": "Tratamientos faciales y corporales no invasivos con protocolo suizo y f\xF3rmulas Advance Pro. Un ritual de cuidado personal para quien viaja y quiere volver mejor.",
    "malumiere.tag": "Rob\xF3tica \xB7 Luz",
    "malumiere.texto": "Brazo rob\xF3tico de masaje y terapia de luz roja: precisi\xF3n constante, ritmo exacto y una experiencia de spa que se recuerda.",
    "watergen.tag": "Agua \xB7 Sustentabilidad",
    "watergen.texto": "Agua potable generada a partir de la humedad del aire. Hoteles, eventos y comunidades con agua propia, sin pipas ni botellas de pl\xE1stico.",
    "proximo.tag": "Pr\xF3ximamente",
    "proximo.titulo": "Tu concepto",
    "proximo.texto": "\xBFTienes una idea que merece un destino? La evaluamos contigo y dise\xF1amos un piloto.",
    "concepto.mas": "Conocer m\xE1s",
    "enfoque.kicker": "Enfoque",
    "enfoque.titulo": "De la idea al destino",
    "paso1.titulo": "Descubrir",
    "paso1.texto": "Seleccionamos conceptos con impacto real en la experiencia del visitante y en la ciudad.",
    "paso2.titulo": "Pilotear",
    "paso2.texto": "Los probamos en un destino con operaci\xF3n local, socios reales y m\xE9tricas claras.",
    "paso3.titulo": "Escalar",
    "paso3.texto": "Lo que funciona viaja a las dem\xE1s ciudades con el mismo est\xE1ndar.",
    "presencia.kicker": "Presencia",
    "presencia.titulo": "Cuatro ciudades, un mismo est\xE1ndar",
    "presencia.texto": "De la frontera al Caribe: operamos donde el turismo, los negocios y la innovaci\xF3n se encuentran.",
    "ciudad.tijuana": "Tijuana",
    "ciudad.tijuana.nota": "Frontera e innovaci\xF3n",
    "ciudad.guadalajara": "Guadalajara",
    "ciudad.guadalajara.nota": "Tecnolog\xEDa y talento",
    "ciudad.cdmx": "Ciudad de M\xE9xico",
    "ciudad.cdmx.nota": "Cultura y negocios",
    "ciudad.cancun": "Canc\xFAn",
    "ciudad.cancun.nota": "Turismo y Caribe",
    "contacto.kicker": "Contacto",
    "contacto.titulo": "\xBFLlevamos tu concepto a destino?",
    "contacto.texto": "Escr\xEDbenos para alianzas, pilotos en hoteles o eventos y nuevas ciudades.",
    "contacto.cta": "Escr\xEDbenos",
    "pie.lema": "Turismo e Innovaci\xF3n",
    "pie.terminos": "T\xE9rminos",
    "pie.derechos": "Todos los derechos reservados."
  };
  var EN = {
    "meta.titulo": "DEADSEA \xB7 Tourism & Innovation",
    "meta.descripcion": "DEADSEA presents innovative wellness, technology and sustainability concepts in Tijuana, Guadalajara, Mexico City and Canc\xFAn.",
    "nav.conceptos": "Concepts",
    "nav.enfoque": "Approach",
    "nav.presencia": "Locations",
    "nav.contacto": "Contact",
    "nav.idioma": "Language",
    "hero.kicker": "Tourism & Innovation",
    "hero.titulo_html": 'Concepts you <span class="brillo">experience</span>,<br>not just read about.',
    "hero.texto": "DEADSEA brings innovative wellness, technology and sustainability concepts to the destinations where they matter \u2014 designed for the traveller and for the city that welcomes them.",
    "hero.cta1": "Explore concepts",
    "hero.cta2": "Let's talk",
    "hero.dato1": "cities",
    "hero.dato2": "concepts",
    "hero.dato3": "languages",
    "chip.agua": "Water",
    "chip.luz": "Light",
    "chip.bienestar": "Wellness",
    "conceptos.kicker": "Portfolio",
    "conceptos.titulo": "Innovative concepts",
    "conceptos.texto": "Each concept is independent and has its own team. DEADSEA selects them, presents them and brings them to the destinations where they make the most sense.",
    "individuel.tag": "Wellness \xB7 Geneva \u2192 Mexico",
    "individuel.texto": "Non-invasive facial and body treatments with a Swiss protocol and Advance Pro formulas. A self-care ritual for those who travel and want to come back better.",
    "malumiere.tag": "Robotics \xB7 Light",
    "malumiere.texto": "A robotic massage arm with red-light therapy: consistent precision, exact rhythm and a spa experience you remember.",
    "watergen.tag": "Water \xB7 Sustainability",
    "watergen.texto": "Drinking water generated from the humidity in the air. Hotels, events and communities with their own water \u2014 no trucks, no plastic bottles.",
    "proximo.tag": "Coming soon",
    "proximo.titulo": "Your concept",
    "proximo.texto": "Have an idea that deserves a destination? We evaluate it with you and design a pilot.",
    "concepto.mas": "Learn more",
    "enfoque.kicker": "Approach",
    "enfoque.titulo": "From idea to destination",
    "paso1.titulo": "Discover",
    "paso1.texto": "We select concepts with real impact on the visitor experience and on the city.",
    "paso2.titulo": "Pilot",
    "paso2.texto": "We test them in one destination with local operations, real partners and clear metrics.",
    "paso3.titulo": "Scale",
    "paso3.texto": "What works travels to the other cities with the same standard.",
    "presencia.kicker": "Locations",
    "presencia.titulo": "Four cities, one standard",
    "presencia.texto": "From the border to the Caribbean: we operate where tourism, business and innovation meet.",
    "ciudad.tijuana": "Tijuana",
    "ciudad.tijuana.nota": "Border & innovation",
    "ciudad.guadalajara": "Guadalajara",
    "ciudad.guadalajara.nota": "Tech & talent",
    "ciudad.cdmx": "Mexico City",
    "ciudad.cdmx.nota": "Culture & business",
    "ciudad.cancun": "Canc\xFAn",
    "ciudad.cancun.nota": "Tourism & the Caribbean",
    "contacto.kicker": "Contact",
    "contacto.titulo": "Shall we take your concept places?",
    "contacto.texto": "Write to us about partnerships, hotel or event pilots and new cities.",
    "contacto.cta": "Write to us",
    "pie.lema": "Tourism & Innovation",
    "pie.terminos": "Terms",
    "pie.derechos": "All rights reserved."
  };
  var TEXTOS = { es: ES, en: EN };
  var esIdioma = (valor) => IDIOMAS.includes(valor);
  var esClave = (valor) => valor in ES;
  var texto = (idioma, clave) => TEXTOS[idioma][clave];
  var CLAVE_ALMACEN = "deadsea-idioma";
  function idiomaGuardado() {
    try {
      const guardado = localStorage.getItem(CLAVE_ALMACEN);
      if (esIdioma(guardado)) return guardado;
    } catch {
    }
    return IDIOMA_PREDETERMINADO;
  }
  function guardarIdioma(idioma) {
    try {
      localStorage.setItem(CLAVE_ALMACEN, idioma);
    } catch {
    }
  }
  function aplicarIdioma(idioma, raiz = document) {
    document.documentElement.lang = idioma === "es" ? "es-MX" : "en";
    for (const el of raiz.querySelectorAll("[data-i18n]")) {
      const clave = el.dataset.i18n ?? "";
      if (!esClave(clave)) continue;
      if (clave.endsWith("_html")) el.innerHTML = texto(idioma, clave);
      else el.textContent = texto(idioma, clave);
    }
    document.title = texto(idioma, "meta.titulo");
    document.querySelector('meta[name="description"]')?.setAttribute("content", texto(idioma, "meta.descripcion"));
    for (const boton of raiz.querySelectorAll("[data-idioma]")) {
      boton.setAttribute("aria-pressed", String(boton.dataset.idioma === idioma));
    }
  }

  // src/parallax.ts
  var desplazamiento = (scrollY2, factor, limite = 200) => Math.max(-limite, Math.min(limite, Math.round(scrollY2 * factor)));
  function iniciarParallax() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const capas = [...document.querySelectorAll("[data-parallax]")];
    if (!capas.length) return;
    let pendiente = false;
    const pintar = () => {
      pendiente = false;
      for (const capa of capas) {
        const img = capa.querySelector("img");
        if (img) img.style.transform = `translateY(${desplazamiento(scrollY, Number(capa.dataset.parallax) || 0.3)}px)`;
      }
    };
    addEventListener("scroll", () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(pintar);
      }
    }, { passive: true });
    pintar();
  }

  // src/proteger.ts
  function iniciarProteccion(selector = "img.protegida") {
    const esProtegida = (t) => t instanceof HTMLImageElement && t.matches(selector);
    document.addEventListener("contextmenu", (e) => {
      if (esProtegida(e.target)) e.preventDefault();
    });
    document.addEventListener("dragstart", (e) => {
      if (esProtegida(e.target)) e.preventDefault();
    });
  }

  // src/main.ts
  iniciarParallax();
  iniciarProteccion();
  aplicarIdioma(idiomaGuardado());
  document.addEventListener("click", (e) => {
    const boton = e.target?.closest("[data-idioma]");
    if (!boton || !esIdioma(boton.dataset.idioma)) return;
    aplicarIdioma(boton.dataset.idioma);
    guardarIdioma(boton.dataset.idioma);
  });
  var barra = document.querySelector(".barra");
  document.querySelector(".menu-boton")?.addEventListener("click", (e) => {
    const abierto = barra?.classList.toggle("abierta") ?? false;
    e.currentTarget.setAttribute("aria-expanded", String(abierto));
  });
  document.querySelectorAll(".barra nav a").forEach(
    (a) => a.addEventListener("click", () => barra?.classList.remove("abierta"))
  );
  var marcarBarra = () => barra?.classList.toggle("desplazada", scrollY > 12);
  addEventListener("scroll", marcarBarra, { passive: true });
  marcarBarra();
  var aparecer = document.querySelectorAll(".aparece");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entradas) => {
      for (const ent of entradas) if (ent.isIntersecting) {
        ent.target.classList.add("visible");
        io.unobserve(ent.target);
      }
    }, { threshold: 0.15 });
    aparecer.forEach((el) => io.observe(el));
  } else aparecer.forEach((el) => el.classList.add("visible"));
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = String((/* @__PURE__ */ new Date()).getFullYear());
})();
