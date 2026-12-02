import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto {
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input class="buscar" [(ngModel)]="busqueda" placeholder="Buscar producto...">

    <ul>
      @for (p of filtrados; track p.nombre) {
        <li>
          <span>{{ p.nombre }}</span>
          <strong>{{ p.precio }} €</strong>
          <button (click)="borrar(p)">✕</button>
        </li>
      } @empty {
        <li class="vacio">No hay resultados</li>
      }
    </ul>

    <h2>Añadir producto</h2>
    <div class="nuevo">
      <input [(ngModel)]="nuevoNombre" placeholder="Nombre">
      <input [(ngModel)]="nuevoPrecio" type="number" placeholder="Precio">
      <button (click)="anadir()">Añadir</button>
    </div>
  `,
  styles: [`
    input { padding: 10px; border: 1px solid #ccc; border-radius: 8px; font-size: 1rem; }
    .buscar { width: 100%; box-sizing: border-box; }
    ul { list-style: none; padding: 0; }
    li { display: flex; gap: 12px; align-items: center; padding: 10px 0; border-bottom: 1px solid #ddd; }
    li span { flex: 1; }
    li.vacio { color: #888; }
    .nuevo { display: flex; gap: 8px; flex-wrap: wrap; }
    .nuevo input { flex: 1; min-width: 90px; }
    button { padding: 10px 14px; border: 0; border-radius: 8px; background: #3b5bdb; color: #fff; cursor: pointer; }
    li button { background: transparent; color: #888; padding: 4px 8px; }
  `]
})
export class ProductosComponent {
  busqueda = '';
  nuevoNombre = '';
  nuevoPrecio: number | null = null;

  productos: Producto[] = [
    { nombre: 'Teclado', precio: 25 },
    { nombre: 'Ratón', precio: 15 },
    { nombre: 'Monitor', precio: 120 },
    { nombre: 'Auriculares', precio: 40 }
  ];

  get filtrados(): Producto[] {
    const q = this.busqueda.toLowerCase();
    return this.productos.filter(p => p.nombre.toLowerCase().includes(q));
  }

  anadir(): void {
    if (!this.nuevoNombre.trim() || this.nuevoPrecio === null) return;
    this.productos.push({ nombre: this.nuevoNombre.trim(), precio: this.nuevoPrecio });
    this.nuevoNombre = '';
    this.nuevoPrecio = null;
  }

  borrar(p: Producto): void {
    this.productos = this.productos.filter(x => x !== p);
  }
}
