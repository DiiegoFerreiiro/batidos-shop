import raw from './products.json';
import type { Product } from '../types';

export const products: Product[] = raw as Product[];

export const getProductById = (id: number): Product | undefined =>
  products.find((p) => p.id === id);

/** Precio efectivo: el de oferta si existe. */
/** Porcentaje de descuento de la oferta (0 si no hay oferta). */
export const descuento = (p: Product): number =>
  p.precioOferta === undefined ? 0 : Math.round((1 - p.precioOferta / p.precio) * 100);

export const precioFinal = (p: Product): number => p.precioOferta ?? p.precio;