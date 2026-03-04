import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  CrudCrudPostsService,
  CreatePostRequest,
  PostResponse,
  PutResponse,
  CreatePutRequest,
  CrudCrudPutService
} from './crudcrud-posts.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // URL base del API (pégala aquí o desde el input cuando expire tu token)
  apiBaseUrl: string = 'https://crudcrud.com/api/364c1017841f46ddad365e1c166532ed';

  // Datos a enviar en el POST
  form: CreatePostRequest = {
    title: '',
    body: '',
    userId: 1
  };

  // Respuesta del POST
  createdPost: PostResponse | null = null;
  //Respuesta del PUT
  createdPut: PutResponse | null = null;

  loading = false;
  errorMessage = '';

  constructor(
    private postsApi: CrudCrudPostsService,
    private putsApi: CrudCrudPutService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) { }

  // Se ejecuta al presionar el botón "Enviar PUT"
  sendPost(): void {
    this.errorMessage = '';
    this.createdPost = null;

    // Validaciones simples
    if (!this.apiBaseUrl.trim()) {
      this.errorMessage = 'La URL del API es obligatoria.';
      return;
    }
    if (!this.form.title.trim() || !this.form.body.trim()) {
      this.errorMessage = 'Título y body son obligatorios.';
      return;
    }

    this.loading = true;

    // Llamada al POST usando la URL del input
    this.postsApi.createPost(this.apiBaseUrl.trim(), this.form).subscribe({
      next: (res) => {
        // Aseguramos actualización de UI
        this.zone.run(() => {
          this.createdPost = res;
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        this.zone.run(() => {
          this.loading = false;
          this.errorMessage = 'Error al hacer POST. Revisa la URL o el token.';
          console.error(err);
          this.cdr.detectChanges();
        });
      }
    });
  }

  //********************************PUT*****************************//
  // Datos a enviar en el PUT
  formput: CreatePutRequest = {
    title: '',
    body: '',
    userId: 1
  };

  // Se ejecuta al presionar el botón "Enviar PUT"
  postId: string = '';
  sendPut(): void {
    this.errorMessage = '';
    this.createdPut = null;

    if (!this.postId.trim()) {
      this.errorMessage = 'El ID es obligatorio para hacer PUT';
      return;
    }

    this.loading = true;

    this.putsApi.createPut(
      this.apiBaseUrl.trim(),
      this.postId,
      this.formput
    ).subscribe({
      next: (res) => {
        // CrudCrud a menudo devuelve un cuerpo vacío (null) tras un PUT exitoso.
        // Si es null, formamos el objeto con los datos enviados para que se muestre.
        this.createdPut = res ? res : { _id: this.postId, ...this.formput };
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Error al hacer PUT';
        console.error(err);
      }
    });
  }


}
