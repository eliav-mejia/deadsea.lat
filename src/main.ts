import { aplicarIdioma, esIdioma, guardarIdioma, idiomaGuardado } from './i18n';
import { iniciarParallax } from './parallax';
import { iniciarProteccion } from './proteger';

iniciarParallax();
iniciarProteccion();

// Idioma: español (México) por defecto; inglés con la bandera de Suiza.
aplicarIdioma(idiomaGuardado());

document.addEventListener('click', (e) => {
  const boton = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-idioma]');
  if (!boton || !esIdioma(boton.dataset.idioma)) return;
  aplicarIdioma(boton.dataset.idioma);
  guardarIdioma(boton.dataset.idioma);
});

// Menú móvil.
const barra = document.querySelector<HTMLElement>('.barra');
document.querySelector<HTMLButtonElement>('.menu-boton')?.addEventListener('click', (e) => {
  const abierto = barra?.classList.toggle('abierta') ?? false;
  (e.currentTarget as HTMLButtonElement).setAttribute('aria-expanded', String(abierto));
});
document.querySelectorAll('.barra nav a').forEach((a) =>
  a.addEventListener('click', () => barra?.classList.remove('abierta')),
);

// Sombra de la barra al desplazarse.
const marcarBarra = () => barra?.classList.toggle('desplazada', scrollY > 12);
addEventListener('scroll', marcarBarra, { passive: true });
marcarBarra();

// Aparición suave de secciones (el CSS la desactiva con prefers-reduced-motion).
const aparecer = document.querySelectorAll<HTMLElement>('.aparece');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entradas) => {
    for (const ent of entradas) if (ent.isIntersecting) { ent.target.classList.add('visible'); io.unobserve(ent.target); }
  }, { threshold: 0.15 });
  aparecer.forEach((el) => io.observe(el));
} else aparecer.forEach((el) => el.classList.add('visible'));

const anio = document.getElementById('anio');
if (anio) anio.textContent = String(new Date().getFullYear());
