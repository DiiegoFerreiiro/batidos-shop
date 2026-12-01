import raw from './products.json';
import type { Product } from '../types';

export const products: Product[] = raw as Product[];

export const getProductById = (id: number): Product | undefined =>
  products.find((p) => p.id === id);

/** Precio efectivo: el de oferta si existe. */
export const precioFinal = (p: Product): number => p.precioOferta ?? p.precio;