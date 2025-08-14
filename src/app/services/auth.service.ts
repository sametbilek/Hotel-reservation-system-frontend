// src/app/services/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map, catchError, of } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { Router } from '@angular/router'; // Router'ı import et

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private loggedInStatus = new BehaviorSubject<boolean | null>(null);
  public loggedIn$ = this.loggedInStatus.asObservable();
  
  private authStatus$: Observable<boolean>;
  
  constructor(private http: HttpClient, private router: Router) { // Router'ı enjekte et
    this.authStatus$ = this.checkAuthenticationStatus().pipe(
      tap(status => this.loggedInStatus.next(status)),
      shareReplay(1)
    );
  }
  
  login(credentials: any): Observable<boolean> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials, { withCredentials: true }).pipe(
      tap(() => {
        this.loggedInStatus.next(true);
        this.router.navigate(['/reservations']); // Giriş yapınca yönlendirmeyi buradan yap
      }),
      map(() => true),
      catchError(() => {
        this.loggedInStatus.next(false);
        return of(false);
      })
    );
  }

  logout(): Observable<boolean> {
    return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.loggedInStatus.next(false);
        this.router.navigate(['/login']); // Çıkış yapınca yönlendirmeyi buradan yap
      }),
      map(() => true),
      catchError(error => {
        console.error('Çıkış işlemi başarısız oldu', error);
        this.loggedInStatus.next(false);
        return of(false);
      })
    );
  }
  
  // checkAuthenticationStatus ve isLoggedIn metotları doğru, olduğu gibi kalabilir.
  private checkAuthenticationStatus(): Observable<boolean> {
    return this.http.get('http://localhost:8080/api/rooms', { withCredentials: true }).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  isLoggedIn(): Observable<boolean | null> {
    if (this.loggedInStatus.getValue() !== null) {
      return this.loggedIn$;
    }
    return this.authStatus$;
  }
}