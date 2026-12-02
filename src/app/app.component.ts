import { Component } from '@angular/core';
import { ProductosComponent } from './productos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductosComponent],
  template: `<main><h1>Buscador de productos</h1><app-productos /></main>`,
  styles: [`main { max-width: 560px; margin: 0 auto; padding: 24px 16px; }`]
})
export class AppComponent {}
