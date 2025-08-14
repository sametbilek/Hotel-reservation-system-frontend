// src/app/app.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router , RouterModule} from '@angular/router'; 
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone:true,
    imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Otel Rezervasyon Sistemi';
  isLoggedIn$: Observable<boolean | null>;

    constructor(
    public authService: AuthService,
    private router: Router
  ) {
    this.isLoggedIn$ = this.authService.isLoggedIn();
  }
  
  logout(): void {
    this.authService.logout().subscribe(); // Sadece logout metodunu çağır, yönlendirme service'de
  }
}