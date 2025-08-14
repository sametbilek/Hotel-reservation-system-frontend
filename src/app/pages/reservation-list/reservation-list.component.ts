import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../services/reservation.service';
import { Observable, catchError, of } from 'rxjs';
import { Reservation } from '../../reservation-model'; // Modelin yolunu varsayıyoruz.

@Component({
  selector: 'app-reservations',
  standalone:true,
  imports: [
    CommonModule
  ],
  templateUrl: './reservation-list.html',
  styleUrls: ['./reservation-list.css']
})
export class ReservationsComponent implements OnInit {
  // Gelen veriyi tutmak için bir Observable tanımlıyoruz.
  reservations$!: Observable<Reservation[]>;
  error: string | null = null;

  constructor(private reservationService: ReservationService) { }

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.reservations$ = this.reservationService.getReservations().pipe(
      catchError(err => {
        this.error = 'Rezervasyonlar yüklenirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.';
        console.error(err);
        return of([]); // Hata durumunda boş bir dizi döndür.
      })
    );
  }
}
