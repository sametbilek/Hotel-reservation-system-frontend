import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/api/reservations';

  constructor(private http: HttpClient) { }

  /**
   * Tüm rezervasyonları getirir.
   * withCredentials: true sayesinde tarayıcı, jwt-token cookie'sini
   * bu isteğe otomatik olarak ekleyecektir.
   */
  getReservations(): Observable<any> {
    return this.http.get<any>(this.apiUrl, { 
      withCredentials: true 
    });
  }

  /**
   * Yeni bir rezervasyon oluşturur.
   * withCredentials: true sayesinde tarayıcı, jwt-token cookie'sini
   * bu isteğe otomatik olarak ekleyecektir.
   */
  createReservation(reservationData: any): Observable<any> {
    return this.http.post(this.apiUrl, reservationData, { 
      withCredentials: true 
    });
  }
}
