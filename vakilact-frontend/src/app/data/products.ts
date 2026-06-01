import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    nombre: 'Queso Fresco',
    precio: 18,
    imagen: '/images/queso-fresco.jpg',
    descripcion: 'Queso fresco artesanal.'
  },
  {
    id: 2,
    nombre: 'Yogurt Natural',
    precio: 8.5,
    imagen: '/images/yogurt-natural.jpg',
    descripcion: 'Yogurt natural elaborado con leche fresca.'
  },
  {
    id: 3,
    nombre: 'Leche Fresca',
    precio: 6.5,
    imagen: '/images/leche-fresca.jpg',
    descripcion: 'Leche fresca pasteurizada.'
  }
];