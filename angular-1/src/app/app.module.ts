import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

/**
 * AppModule
 * Módulo raíz de la aplicación.
 *
 * - Declara el componente principal (AppComponent).
 * - Importa BrowserModule y FormsModule.
 * - FormsModule es necesario para utilizar [(ngModel)].
 */
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}