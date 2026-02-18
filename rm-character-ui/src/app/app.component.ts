// CommonModule: nos da directivas básicas como *ngIf y pipes como | json
import { CommonModule } from '@angular/common';

// Importamos herramientas del core de Angular:
// - Component: para declarar el componente
// - ChangeDetectorRef: para forzar actualización de la vista cuando cambian datos
// - NgZone: para asegurarnos de que Angular detecte los cambios en operaciones asíncronas
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';

// FormsModule: necesario para usar [(ngModel)] (two-way binding) en inputs
import { FormsModule } from '@angular/forms';

// Operadores de RxJS:
// - timeout: lanza error si la petición tarda demasiado
// - finalize: ejecuta código al final (con éxito o con error)
import { timeout, finalize } from 'rxjs/operators';

// Servicio que se encarga de llamar a la API de Rick & Morty
import { RickMortyService } from './services/rick-morty.service';

// Modelo (interfaz) que representa la estructura de datos del personaje
import { Character } from './models/character';

@Component({
  // Selector del componente: <app-root></app-root>
  selector: 'app-root',

  // Componente standalone (Angular moderno, no usa NgModule)
  standalone: true,

  // Módulos que este componente necesita en su template
  imports: [CommonModule, FormsModule],

  // Usamos archivos externos para la vista (HTML) y los estilos (CSS)
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // ID del personaje que el usuario escribe en el input (valor inicial por defecto)
  characterId: number = 108;

  // Aquí guardamos el personaje obtenido de la API.
  // Es null cuando todavía no hay resultado o se limpió la pantalla.
  character: Character | null = null;

  // Bandera para mostrar u ocultar el mensaje "Cargando..."
  loading: boolean = false;

  // Mensaje de error que se muestra en pantalla si algo falla
  errorMessage: string = '';

  // Inyectamos dependencias en el constructor:
  // - RickMortyService: para consumir la API
  // - ChangeDetectorRef: para forzar que Angular actualice la vista
  // - NgZone: para ejecutar cambios dentro del "contexto" de Angular
  constructor(
    private rm: RickMortyService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  // Método que se ejecuta cuando el usuario presiona el botón "Buscar"
  load(): void {

    // 1) Limpiamos mensajes y resultados anteriores
    this.errorMessage = '';
    this.character = null;

    // 2) Validamos el ID que escribió el usuario
    const id = Number(this.characterId);   // Convertimos a número por seguridad

    // Si no es un número válido o es menor o igual a 0, mostramos error
    if (!Number.isFinite(id) || id <= 0) {
      this.errorMessage = 'Ingresa un ID válido (>= 1).';
      return;  // Detenemos la ejecución del método
    }

    // 3) Llamamos al servicio que hace la petición HTTP a la API
    this.rm.getCharacter(id).pipe().subscribe({ //Cuando llegue la respuesta haz....
      // Caso ÉXITO: la API respondió correctamente
    next: (data) => {
    // "next" se ejecuta cuando la petición HTTP fue exitosa.
    // "data" contiene la respuesta de la API (ya convertida al tipo Character).
    // Ejecutamos este bloque dentro de la zona de Angular para asegurarnos
    // de que Angular detecte los cambios que vamos a hacer en el estado del componente.
    this.zone.run(() => {
    // Guardamos el personaje recibido de la API en la variable del componente.
    // Esta variable está enlazada al HTML, así que al cambiarla,
    // el template podrá mostrar los datos del personaje.
    this.character = data;
    // Forzamos a Angular a ejecutar inmediatamente la detección de cambios.
    // Esto provoca que la vista (HTML) se actualice en ese mismo momento
    // y muestre la información del personaje en pantalla.
    this.cdr.detectChanges();
  });
},
      // Caso ERROR: algo falló en la petición
      error: (err) => {
        this.zone.run(() => {

          // Si el error fue por timeout
          if (err?.name === 'TimeoutError') {
            this.errorMessage = 'Timeout: la API tardó demasiado (10s).';
            return;
          }

          // Si la API respondió 404 (no encontrado)
          if (err?.status === 404) {
            this.errorMessage = 'No existe ese personaje (404).';
          } else {
            // Cualquier otro tipo de error
            this.errorMessage = 'Error al llamar la API. Revisa tu conexión.';
          }

          // Actualizamos la vista para mostrar el mensaje de error
          this.cdr.detectChanges();
        });
      }
    });
  }
}
