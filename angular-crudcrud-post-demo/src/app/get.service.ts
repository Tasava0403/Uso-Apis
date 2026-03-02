import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';

export interface Datos {
  title: string;
  body: string;
  userId: number;
  _id: string;
}

@Injectable({
  providedIn: 'root'
})
export class GetCrudcrud {

  private readonly baseUrl = 'https://crudcrud.com/api/';

  constructor(private http: HttpClient) {}

  getBusqueda(token: string, id: string): Observable<Datos[]> {
    return this.http.get<Datos[]>(`${this.baseUrl}${token}/posts/${id}`);
  }
}