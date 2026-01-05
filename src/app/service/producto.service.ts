import { Injectable } from '@angular/core';
import { Producto } from '../model/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop Dell XPS 15',
      precio: 1299.99,
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },
    {
      id: 2,
      nombre: 'iPhone 15 Pro',
      precio: 999.99,
      imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500'
    },
    {
      id: 3,
      nombre: 'Samsung Galaxy Watch',
      precio: 299.99,
      imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500'
    },
    {
      id: 4,
      nombre: 'Auriculares Sony WH-1000XM5',
      precio: 399.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 5,
      nombre: 'Teclado Mecánico Logitech',
      precio: 149.99,
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'
    },
    {
      id: 6,
      nombre: 'Monitor LG UltraWide 34"',
      precio: 599.99,
      imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500'
    },
    {
      id: 7,
      nombre: 'Mouse Logitech MX Master 3',
      precio: 99.99,
      imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500'
    },
    {
      id: 8,
      nombre: 'Cámara Canon EOS R6',
      precio: 2499.99,
      imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500'
    }
  ];

  constructor() { }

  getProductos(): Producto[] {
    return this.productos;
  }

  crearProducto(producto: Omit<Producto, 'id'>): Producto {
    const nuevoId = this.productos.length > 0 
      ? Math.max(...this.productos.map(p => p.id)) + 1 
      : 1;
    
    const nuevoProducto: Producto = {
      id: nuevoId,
      ...producto
    };
    
    this.productos.push(nuevoProducto);
    return nuevoProducto;
  }
}

