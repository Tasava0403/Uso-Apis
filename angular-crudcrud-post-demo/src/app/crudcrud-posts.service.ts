// Servicio para consumir CrudCrud con POST usando una URL dinámica

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Payload que enviamos en el POST (CrudCrud lo guarda y regresa un _id)
export interface CreatePostRequest {
  title: string;
  body: string;
  userId: number;
}

export interface CreatePutRequest {
  title: string;
  body: string;
  userId: number;
}
// Respuesta del API (mismo payload + _id)
export interface PostResponse extends CreatePostRequest {
  _id: string;
}
export interface PutResponse extends CreatePutRequest {
  _id: string;
}

@Injectable({ providedIn: 'root' })
export class CrudCrudPostsService {

  constructor(private http: HttpClient) { }

  // POST: crea un post en {baseUrl}/posts
  createPost(baseUrl: string, payload: CreatePostRequest): Observable<PostResponse> {
    // baseUrl ejemplo: https://crudcrud.com/api/364c1017841f46ddad365e1c166532ed
    const url = `${baseUrl}/posts`;
    return this.http.post<PostResponse>(url, payload);
  }
}

@Injectable({ providedIn: 'root' })
export class CrudCrudPutService {

  constructor(private http: HttpClient) { }

  createPut(baseUrl: string, id: string, payload: any): Observable<any> {
    const cleanBaseUrl = baseUrl.replace(/\/$/, '');
    const url = `${cleanBaseUrl}/posts/${id}`;

    // Clonamos el payload para no mutar el original
    const payloadToSend = { ...payload };

    // CrudCrud y Mongo no permiten actualizar el campo _id, así que lo removemos
    if (payloadToSend._id) {
      delete payloadToSend._id;
    }

    return this.http.put(url, payloadToSend);
  }
}

