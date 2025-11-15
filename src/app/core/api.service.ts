import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'https://localhost:7220/api'; // change port to your API port

  constructor(private http: HttpClient) {}

  post<T>(endpoint: string, body: any, token?: string): Observable<T> {
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, { headers });
  }

  get<T>(endpoint: string, token?: string) {
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, { headers });
  }
}
