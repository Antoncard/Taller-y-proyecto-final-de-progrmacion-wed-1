// app.config.ts
// Configuración global de la aplicación

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

// HttpClient
import {
  provideHttpClient,
  withInterceptors,
  withFetch
} from '@angular/common/http';

import { routes } from './app.routes';
import { apiKeyInterceptor } from './interceptors/api-key.interceptor';

export const appConfig: ApplicationConfig = {

  providers: [

    // Habilitar rutas
    provideRouter(routes),

    // Habilitar HttpClient + interceptores + fetch API
    provideHttpClient(
      withFetch(),
      withInterceptors([apiKeyInterceptor])
    )

  ]

};