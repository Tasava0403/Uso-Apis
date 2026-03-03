import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, NgZone, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CrudCrudPostsService, CreatePostRequest, PostResponse} from './crudcrud-posts.service';
import { Datos, GetCrudcrud} from './get.service';

type LoadState = 'idle' | 'loading' | 'success' | 'error' | 'cargando' | 'loadingDelete';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  //Delete 
  deleteId: string = '';
  // URL base del API (pégala aquí o desde el input cuando expire tu token)
  apiBaseUrl: string = 'https://crudcrud.com/api/PEGA_AQUI_TU_TOKEN';
  DeleteBaseUrl: string = 'https://crudcrud.com/api/PEGA_AQUI_TU_TOKEN';

  // Datos a enviar en el POST
  form: CreatePostRequest = {
    title: '',
    body: '',
    userId: 1
  };

  // Respuesta del POST
  createdPost: PostResponse | null = null;

  loading = false;
  errorMessage = '';

  constructor(
    private postsApi: CrudCrudPostsService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private crudService: GetCrudcrud
  ) {}

  // Se ejecuta al presionar el botón "Enviar POST"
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
  //******************************************+ */
  getToken: string = '';
  getId: string = '';

  state = signal<LoadState>('idle');
  datosget = signal<Datos[] | null>(null);
  errorgetMsg = signal<string>('');

  cargando = computed(() => this.state() === 'loading');

  getApi(): void {
    const token = this.getToken.trim();
    const id = this.getId.trim();

    if (!token) {
      this.errorgetMsg.set('Debe ingresar un token válido.');
      return;
    }

    this.state.set('loading');
    this.errorgetMsg.set('');
    this.datosget.set(null);

    this.crudService.getBusqueda(token, id).subscribe({
      next: (data) => {
        this.datosget.set(data);
        this.state.set('success');
      },
      error: (err) => {
        const msg =
          err?.status === 404
            ? 'Recurso no encontrado (404).'
            : err?.message
            ? String(err.message)
            : 'Error desconocido llamando la API.';

        this.errorgetMsg.set(msg);
        this.state.set('error');
      }
    });
  }
 //Delete------------------------------------------------------------------
  deleteErrorMessage: string = '';
  loadingDelete = false;
 
 sendDelete(): void {

  if (!this.DeleteBaseUrl.trim()) {
    this.deleteErrorMessage = 'La URL del API es obligatoria.';
    return;
  }

  if (!this.deleteId.trim()) {
    this.deleteErrorMessage = 'Debes ingresar el _id del post a eliminar.';
    return;
  }

  this.loadingDelete = true;

  this.postsApi.deletePost(this.DeleteBaseUrl.trim(), this.deleteId.trim())
    .subscribe({
      next: () => {
        this.loadingDelete = false;
        this.deleteErrorMessage = 'Post eliminado correctamente.';
        this.deleteId = '';
      },
      error: (err) => {
        this.loadingDelete = false;
        this.deleteErrorMessage = 'Error al hacer DELETE. Verifica el ID.';
        console.error(err);
      }
    });
  }
}
