// Registro tipado de conceptos que presenta DEADSEA. Una entrada por concepto;
// si un concepto crece a página propia, su carpeta va en marcas/<id>/ y sus imágenes en /images/<id>/.
export interface Marca {
  id: string;
  nombre: string;
  carpetaImagenes: `/images/${string}/`;
  contacto?: string;
}

export const MARCAS: readonly Marca[] = [
  { id: 'individuel', nombre: 'Individuel', carpetaImagenes: '/images/individuel/' },
  { id: 'malumiere', nombre: 'MA Lumière', carpetaImagenes: '/images/malumiere/' },
  { id: 'watergen', nombre: 'Watergen', carpetaImagenes: '/images/watergen/' },
];

export const marcaPorId = (id: string | undefined) => MARCAS.find((m) => m.id === id);
