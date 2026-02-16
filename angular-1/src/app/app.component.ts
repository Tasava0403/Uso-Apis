import { Component } from '@angular/core';

/**
 * AppComponent
 * Componente principal de la aplicación.
 *
 * Ejemplo introductorio para:
 * - Mostrar variables en la vista (interpolación).
 * - Capturar datos desde inputs (two-way binding).
 * - Ejecutar acciones desde botones (event binding).
 * - Renderizar listas con ngFor.
 *
 * Los datos están simulados (mock). En clases futuras,
 * esta información puede venir de un API mediante un servicio.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  /**
   * Título mostrado en la vista.
   */
  title: string = 'Introducción a Angular (Ejemplo Básico)';

  /**
   * Nombre capturado desde el input.
   */
  name: string = '';

  /**
   * Lista de productos simulada.
   */
  products: string[] = ['Café', 'Té', 'Pan', 'Leche'];

  /**
   * Campo auxiliar para capturar un nuevo producto.
   */
  newProduct: string = '';

  /**
   * Muestra un saludo usando el nombre ingresado.
   */
  sayHello(): void {
    const trimmedName = this.name.trim();

    if (!trimmedName) {
      alert('Por favor escribe tu nombre.');
      return;
    }

    alert(`Hola ${trimmedName}`);
  }

  /**
   * Agrega un nuevo producto a la lista.
   */
  addProduct(): void {
    const trimmedProduct = this.newProduct.trim();

    if (!trimmedProduct) {
      alert('Por favor escribe el nombre del producto.');
      return;
    }

    this.products.push(trimmedProduct);
    this.newProduct = '';
  }

  /**
   * Limpia la lista de productos.
   */
  clearProducts(): void {
    this.products = [];
  }

  /**
   * Restaura la lista de productos a su estado inicial.
   */
  resetProducts(): void {
    this.products = ['Café', 'Té', 'Pan', 'Leche'];
  }
}