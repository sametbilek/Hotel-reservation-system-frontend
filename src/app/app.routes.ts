// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ReservationsComponent } from './pages/reservation-list/reservation-list.component';
import { authGuard } from './core/auth.guard'; 
import { ReservationFormComponent } from './pages/reservation-form/reservation-form.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: AuthLayoutComponent, // Ana düzen olarak AuthLayoutComponent kullanılıyor
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'reservations', pathMatch: 'full' },
      { path: 'reservations', component: ReservationsComponent },
      { path: 'reservations/new', component: ReservationFormComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];