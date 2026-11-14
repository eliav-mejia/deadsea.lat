import { describe, expect, it } from 'vitest';
import html from '../index.html?raw';
import { IDIOMA_PREDETERMINADO, TEXTOS, esClave } from '../src/i18n';

describe('i18n', () => {
  it('el idioma predeterminado es español', () => expect(IDIOMA_PREDETERMINADO).toBe('es'));
  it('español e inglés tienen las mismas claves y ningún texto vacío', () => {
    expect(Object.keys(TEXTOS.en).sort()).toEqual(Object.keys(TEXTOS.es).sort());
    for (const idioma of ['es', 'en'] as const) for (const v of Object.values(TEXTOS[idioma])) expect(v.trim()).not.toBe('');
  });
  it('cada data-i18n de index.html existe en el diccionario', () => {
    const claves = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    expect(claves.length).toBeGreaterThan(40);
    for (const c of claves) expect(esClave(c), c).toBe(true);
  });
});
