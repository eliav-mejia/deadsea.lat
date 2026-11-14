// Textos del sitio en español (predeterminado, bandera de México) e inglés (bandera de Suiza).
// El HTML ya trae el español, así que sin JavaScript el sitio se lee completo.
// Claves que terminan en «_html» contienen marcado propio (estático, nunca datos del usuario).

export type Idioma = 'es' | 'en';
export const IDIOMAS: readonly Idioma[] = ['es', 'en'];
export const IDIOMA_PREDETERMINADO: Idioma = 'es';

const ES = {
  'meta.titulo': 'DEADSEA · Turismo e Innovación',
  'meta.descripcion': 'DEADSEA presenta conceptos innovadores de bienestar, tecnología y sustentabilidad en Tijuana, Guadalajara, Ciudad de México y Cancún.',

  'nav.conceptos': 'Conceptos',
  'nav.enfoque': 'Enfoque',
  'nav.presencia': 'Presencia',
  'nav.contacto': 'Contacto',
  'nav.idioma': 'Idioma',

  'hero.kicker': 'Turismo e Innovación',
  'hero.titulo_html': 'Conceptos que se <span class="brillo">viven</span>,<br>no que se explican.',
  'hero.texto': 'DEADSEA reúne y lleva a destino conceptos innovadores de bienestar, tecnología y sustentabilidad, pensados para el viajero y para la ciudad que lo recibe.',
  'hero.cta1': 'Ver conceptos',
  'hero.cta2': 'Hablemos',
  'hero.dato1': 'ciudades',
  'hero.dato2': 'conceptos',
  'hero.dato3': 'idiomas',
  'chip.agua': 'Agua',
  'chip.luz': 'Luz',
  'chip.bienestar': 'Bienestar',

  'conceptos.kicker': 'Portafolio',
  'conceptos.titulo': 'Conceptos innovadores',
  'conceptos.texto': 'Cada concepto es independiente y tiene su propio equipo. DEADSEA los selecciona, los presenta y los acerca a los destinos donde tienen más sentido.',

  'individuel.tag': 'Bienestar · Ginebra → México',
  'individuel.texto': 'Tratamientos faciales y corporales no invasivos con protocolo suizo y fórmulas Advance Pro. Un ritual de cuidado personal para quien viaja y quiere volver mejor.',
  'malumiere.tag': 'Robótica · Luz',
  'malumiere.texto': 'Brazo robótico de masaje y terapia de luz roja: precisión constante, ritmo exacto y una experiencia de spa que se recuerda.',
  'watergen.tag': 'Agua · Sustentabilidad',
  'watergen.texto': 'Agua potable generada a partir de la humedad del aire. Hoteles, eventos y comunidades con agua propia, sin pipas ni botellas de plástico.',
  'proximo.tag': 'Próximamente',
  'proximo.titulo': 'Tu concepto',
  'proximo.texto': '¿Tienes una idea que merece un destino? La evaluamos contigo y diseñamos un piloto.',
  'concepto.mas': 'Conocer más',

  'enfoque.kicker': 'Enfoque',
  'enfoque.titulo': 'De la idea al destino',
  'paso1.titulo': 'Descubrir',
  'paso1.texto': 'Seleccionamos conceptos con impacto real en la experiencia del visitante y en la ciudad.',
  'paso2.titulo': 'Pilotear',
  'paso2.texto': 'Los probamos en un destino con operación local, socios reales y métricas claras.',
  'paso3.titulo': 'Escalar',
  'paso3.texto': 'Lo que funciona viaja a las demás ciudades con el mismo estándar.',

  'presencia.kicker': 'Presencia',
  'presencia.titulo': 'Cuatro ciudades, un mismo estándar',
  'presencia.texto': 'De la frontera al Caribe: operamos donde el turismo, los negocios y la innovación se encuentran.',
  'ciudad.tijuana': 'Tijuana',
  'ciudad.tijuana.nota': 'Frontera e innovación',
  'ciudad.guadalajara': 'Guadalajara',
  'ciudad.guadalajara.nota': 'Tecnología y talento',
  'ciudad.cdmx': 'Ciudad de México',
  'ciudad.cdmx.nota': 'Cultura y negocios',
  'ciudad.cancun': 'Cancún',
  'ciudad.cancun.nota': 'Turismo y Caribe',

  'contacto.kicker': 'Contacto',
  'contacto.titulo': '¿Llevamos tu concepto a destino?',
  'contacto.texto': 'Escríbenos para alianzas, pilotos en hoteles o eventos y nuevas ciudades.',
  'contacto.cta': 'Escríbenos',

  'pie.lema': 'Turismo e Innovación',
  'pie.terminos': 'Términos',
  'pie.derechos': 'Todos los derechos reservados.',
};

export type Clave = keyof typeof ES;

const EN: Record<Clave, string> = {
  'meta.titulo': 'DEADSEA · Tourism & Innovation',
  'meta.descripcion': 'DEADSEA presents innovative wellness, technology and sustainability concepts in Tijuana, Guadalajara, Mexico City and Cancún.',

  'nav.conceptos': 'Concepts',
  'nav.enfoque': 'Approach',
  'nav.presencia': 'Locations',
  'nav.contacto': 'Contact',
  'nav.idioma': 'Language',

  'hero.kicker': 'Tourism & Innovation',
  'hero.titulo_html': 'Concepts you <span class="brillo">experience</span>,<br>not just read about.',
  'hero.texto': 'DEADSEA brings innovative wellness, technology and sustainability concepts to the destinations where they matter — designed for the traveller and for the city that welcomes them.',
  'hero.cta1': 'Explore concepts',
  'hero.cta2': "Let's talk",
  'hero.dato1': 'cities',
  'hero.dato2': 'concepts',
  'hero.dato3': 'languages',
  'chip.agua': 'Water',
  'chip.luz': 'Light',
  'chip.bienestar': 'Wellness',

  'conceptos.kicker': 'Portfolio',
  'conceptos.titulo': 'Innovative concepts',
  'conceptos.texto': 'Each concept is independent and has its own team. DEADSEA selects them, presents them and brings them to the destinations where they make the most sense.',

  'individuel.tag': 'Wellness · Geneva → Mexico',
  'individuel.texto': 'Non-invasive facial and body treatments with a Swiss protocol and Advance Pro formulas. A self-care ritual for those who travel and want to come back better.',
  'malumiere.tag': 'Robotics · Light',
  'malumiere.texto': 'A robotic massage arm with red-light therapy: consistent precision, exact rhythm and a spa experience you remember.',
  'watergen.tag': 'Water · Sustainability',
  'watergen.texto': 'Drinking water generated from the humidity in the air. Hotels, events and communities with their own water — no trucks, no plastic bottles.',
  'proximo.tag': 'Coming soon',
  'proximo.titulo': 'Your concept',
  'proximo.texto': 'Have an idea that deserves a destination? We evaluate it with you and design a pilot.',
  'concepto.mas': 'Learn more',

  'enfoque.kicker': 'Approach',
  'enfoque.titulo': 'From idea to destination',
  'paso1.titulo': 'Discover',
  'paso1.texto': 'We select concepts with real impact on the visitor experience and on the city.',
  'paso2.titulo': 'Pilot',
  'paso2.texto': 'We test them in one destination with local operations, real partners and clear metrics.',
  'paso3.titulo': 'Scale',
  'paso3.texto': 'What works travels to the other cities with the same standard.',

  'presencia.kicker': 'Locations',
  'presencia.titulo': 'Four cities, one standard',
  'presencia.texto': 'From the border to the Caribbean: we operate where tourism, business and innovation meet.',
  'ciudad.tijuana': 'Tijuana',
  'ciudad.tijuana.nota': 'Border & innovation',
  'ciudad.guadalajara': 'Guadalajara',
  'ciudad.guadalajara.nota': 'Tech & talent',
  'ciudad.cdmx': 'Mexico City',
  'ciudad.cdmx.nota': 'Culture & business',
  'ciudad.cancun': 'Cancún',
  'ciudad.cancun.nota': 'Tourism & the Caribbean',

  'contacto.kicker': 'Contact',
  'contacto.titulo': 'Shall we take your concept places?',
  'contacto.texto': 'Write to us about partnerships, hotel or event pilots and new cities.',
  'contacto.cta': 'Write to us',

  'pie.lema': 'Tourism & Innovation',
  'pie.terminos': 'Terms',
  'pie.derechos': 'All rights reserved.',
};

export const TEXTOS: Record<Idioma, Record<Clave, string>> = { es: ES, en: EN };

export const esIdioma = (valor: unknown): valor is Idioma => IDIOMAS.includes(valor as Idioma);
export const esClave = (valor: string): valor is Clave => valor in ES;
export const texto = (idioma: Idioma, clave: Clave): string => TEXTOS[idioma][clave];

const CLAVE_ALMACEN = 'deadsea-idioma';

export function idiomaGuardado(): Idioma {
  try {
    const guardado = localStorage.getItem(CLAVE_ALMACEN);
    if (esIdioma(guardado)) return guardado;
  } catch { /* navegación privada o almacenamiento bloqueado */ }
  return IDIOMA_PREDETERMINADO;
}

export function guardarIdioma(idioma: Idioma): void {
  try { localStorage.setItem(CLAVE_ALMACEN, idioma); } catch { /* sin almacenamiento: solo esta visita */ }
}

export function aplicarIdioma(idioma: Idioma, raiz: ParentNode = document): void {
  document.documentElement.lang = idioma === 'es' ? 'es-MX' : 'en';
  for (const el of raiz.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const clave = el.dataset.i18n ?? '';
    if (!esClave(clave)) continue;
    if (clave.endsWith('_html')) el.innerHTML = texto(idioma, clave);
    else el.textContent = texto(idioma, clave);
  }
  document.title = texto(idioma, 'meta.titulo');
  document.querySelector('meta[name="description"]')?.setAttribute('content', texto(idioma, 'meta.descripcion'));
  for (const boton of raiz.querySelectorAll<HTMLButtonElement>('[data-idioma]')) {
    boton.setAttribute('aria-pressed', String(boton.dataset.idioma === idioma));
  }
}
