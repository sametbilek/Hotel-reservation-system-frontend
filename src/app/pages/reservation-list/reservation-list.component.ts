// src/app/pages/reservation-list/reservation-list.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../services/reservation.service';
import { Observable, catchError, of } from 'rxjs';
import { Reservation } from '../../reservation-model';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [
    CommonModule
    // Eğer HTML'de Pipe kullanıyorsanız, buraya ilgili modülleri eklemelisiniz.
    // Örneğin: DatePipe, CurrencyPipe için CommonModule yeterlidir.
  ],
  templateUrl: './reservation-list.html',
  styleUrls: ['./reservation-list.css']
})
export class ReservationsComponent implements OnInit {
  reservations$!: Observable<Reservation[]>;
  error: string | null = null;
  
  // Modalı yönetmek için yeni değişkenler eklendi
  showModal: boolean = false;
  reservationToDeleteId: number | null = null;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private reservationService: ReservationService) { }

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.reservations$ = this.reservationService.getReservations().pipe(
      catchError(err => {
        this.error = 'Rezervasyonlar yüklenirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.';
        console.error(err);
        return of([]);
      })
    );
  }
  
  /**
   * Silme işlemini başlatmak için modalı açar.
   * @param id Silinecek rezervasyonun ID'si.
   */
  openDeleteModal(id: number): void {
    this.reservationToDeleteId = id;
    this.showModal = true;
    this.successMessage = null;
    this.errorMessage =null;
  }

  /**
   * Silme işlemini onaylar ve API'ye çağrı yapar.
   */
  confirmDelete(): void {
    if (this.reservationToDeleteId !== null) {
      this.reservationService.deleteReservation(this.reservationToDeleteId).subscribe({
        next: () => {
          this.loadReservations();
          this.showModal = false; // Modalı kapat
          this.successMessage = `Rezervasyon ${this.reservationToDeleteId} başarıyla silindi.`;
          console.log(this.successMessage);
        },
        error: (err) => {
          
          this.showModal = false; // Modalı kapat
          this.errorMessage = 'Rezervasyon silinemedi. Lütfen tekrar deneyin.';
          console.error('Rezervasyon silinirken bir hata oluştu:', err);
        }
      });
    }
  }

  /**
   * Silme işlemini iptal eder ve modalı kapatır.
   */
  cancelDelete(): void {
    this.showModal = false;
    this.reservationToDeleteId = null;
    this.successMessage = null;
    this.errorMessage = null;
  }
}