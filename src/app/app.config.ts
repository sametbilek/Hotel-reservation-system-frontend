// src/app/app.config.ts

import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { routes } from './app.routes'; // Rotaları buradan alıyor

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // Rotaları burada kullanıyoruz
    provideHttpClient(),
    importProvidersFrom(ReactiveFormsModule)
  ]
};