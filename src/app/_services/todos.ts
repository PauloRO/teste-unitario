import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Todos {
  apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getTodos() {
    return this.http.get(`${this.apiUrl}/todos`).pipe(map((response: any) => response));
  }

  getById(id: number) {
    return this.http.get(`${this.apiUrl}/todos/${id}`).pipe(map((response: any) => response));
  }
}
