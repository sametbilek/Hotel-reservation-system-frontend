import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Room } from '../reservation-model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private apiUrl = 'http://localhost:8080/api/rooms';

  constructor(private http: HttpClient) { }

  // Backend'deki /api/rooms endpoint'ine GET isteği atarak tüm odaları çeker.
  getRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(this.apiUrl, {
      withCredentials: true // Kimlik doğrulama cookie'sini isteğe eklemek için zorunlu
    });
  }
}