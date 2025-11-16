import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root', // singleton service
})
export class ApiService {
  private baseUrl = environment.apiUrl; // use environment file

  constructor(private http: HttpClient) {}

  // Helper to build headers with optional token
  private getHeaders(token?: string): HttpHeaders {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  // ---------- GET ----------
  get<T>(endpoint: string, token?: string): Observable<T> {
    const headers = this.getHeaders(token);
    return this.http
      .get<T>(`${this.baseUrl}/${endpoint}`, { headers })
      .pipe(catchError(this.handleError));
  }

  // ---------- POST ----------
  post<T>(endpoint: string, body: any, token?: string): Observable<T> {
    const headers = this.getHeaders(token);
    return this.http
      .post<T>(`${this.baseUrl}/${endpoint}`, body, { headers })
      .pipe(catchError(this.handleError));
  }

  // ---------- PUT ----------
  put<T>(endpoint: string, body: any, token?: string): Observable<T> {
    const headers = this.getHeaders(token);
    return this.http
      .put<T>(`${this.baseUrl}/${endpoint}`, body, { headers })
      .pipe(catchError(this.handleError));
  }

  // ---------- DELETE ----------
  delete<T>(endpoint: string, token?: string): Observable<T> {
    const headers = this.getHeaders(token);
    return this.http
      .delete<T>(`${this.baseUrl}/${endpoint}`, { headers })
      .pipe(catchError(this.handleError));
  }

  // ---------- Error handling ----------
  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => error);
  }
}
