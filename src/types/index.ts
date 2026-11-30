export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  descripcionLarga: string;
  precio: number;
  precioOferta?: number;
  destacado: boolean;
  categoria: string;
  tamanoMl: number;
  calorias: number;
  ingredientes: string[];
  vegano: boolean;
  sinLactosa: boolean;
  stock: number;
  imagen: string;
}

export interface CartItem {
  productId: number;
  cantidad: number;
}