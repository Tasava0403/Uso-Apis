// Importamos el decorador Injectable desde Angular.
// Esto nos permite indicar que esta clase puede ser inyectada como dependencia.
import { Injectable } from '@angular/core';

// Importamos HttpClient, que es el servicio de Angular para hacer peticiones HTTP
// (GET, POST, PUT, DELETE, etc.) a una API.
import { HttpClient } from '@angular/common/http';

// Importamos Observable desde RxJS.
// Angular usa Observables para manejar respuestas asíncronas de las peticiones HTTP.
import { Observable } from 'rxjs';

// Importamos el modelo Character, que representa la estructura de datos
// de un personaje de la API de Rick and Morty.
import { Character } from '../models/character';

// El decorador @Injectable indica que esta clase es un servicio
// y que puede ser inyectado en cualquier componente u otro servicio.
// providedIn: 'root' significa que Angular creará una sola instancia (singleton)
// disponible en toda la aplicación.
@Injectable({ providedIn: 'root' })
export class RickMortyService {

  // URL base de la API de Rick and Morty.
  // readonly significa que esta variable no puede ser modificada después de inicializarse.
  private readonly baseUrl = 'https://rickandmortyapi.com/api';

  // En el constructor inyectamos HttpClient.
  // Angular se encarga de crear e inyectar esta dependencia automáticamente.
  constructor(private http: HttpClient) {}

  // Método para obtener un personaje por su ID.
  // Recibe un número (id) y regresa un Observable de tipo Character.
  // Esto significa que la respuesta llegará de forma asíncrona.
  getCharacter(id: number): Observable<Character> {

    // Realizamos una petición HTTP GET a la URL:
    // https://rickandmortyapi.com/api/character/{id}
    // El <Character> indica que esperamos que la respuesta tenga la forma del modelo Character.
    return this.http.get<Character>(`${this.baseUrl}/character/${id}`);
  }
}
