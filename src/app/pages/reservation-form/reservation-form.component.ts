// src/app/pages/reservation-form/reservation-form.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs'; // throwError eklendi
import { ReservationService } from '../../services/reservation.service';
import { RoomService } from '../../services/room.service';
import { Room } from '../../reservation-model';
import { catchError } from 'rxjs/operators'; // catchError eklendi
import { HttpErrorResponse } from '@angular/common/http'; // HttpErrorResponse eklendi

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.css']
})
export class ReservationFormComponent implements OnInit {
  reservationForm: FormGroup;
  successMessage: string | null = null;
  errorMessage: string | null = null;
  isLoading = false;
  rooms$!: Observable<Room[]>;

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService,
    private roomService: RoomService,
    private router: Router
  ) {
    this.reservationForm = this.fb.group({
      customerFirstName: ['', Validators.required],
      customerLastName: ['', Validators.required],
      tckn: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      roomNumber: ['', Validators.required],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.rooms$ = this.roomService.getRooms();
  }

  onSubmit(): void {
    if (this.reservationForm.invalid) {
      this.errorMessage = 'Lütfen tüm alanları doğru bir şekilde doldurun.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    this.reservationService.createReservation(this.reservationForm.value).pipe(
      catchError((error: HttpErrorResponse) => {
        this.isLoading = false;
        if (error.status === 409) {
          this.errorMessage = 'Bu tarihler arasında oda zaten doludur. Lütfen farklı tarihler veya bir oda seçin.';
        } else if (error.error?.message) {
          // Backend'den gelen özel bir hata mesajı varsa
          this.errorMessage = error.error.message;
        } else {
          this.errorMessage = 'Rezervasyon oluşturulurken bir hata oluştu.';
        }
        return throwError(() => error); // Hatanın Observable zincirinde devam etmesini sağlar
      })
    ).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = 'Rezervasyon başarıyla oluşturuldu!';
        this.reservationForm.reset();
        setTimeout(() => this.router.navigate(['/reservations']), 2000);
      },
      error: (err) => {
        // Hata mesajı zaten catchError içinde ayarlandığı için burada ek bir şey yapmaya gerek yok
        console.error('Rezervasyon hatası:', err);
      }
    });
  }
}