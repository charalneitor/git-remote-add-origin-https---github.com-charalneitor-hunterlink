import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// Definimos la interfaz para mantener el tipado fuerte de TypeScript
export interface AuthResponse {
    token: string;
    user: {
        email: string;
        name: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient); // Uso de inject() estilo 2025

    // Signal para saber si el usuario está logueado en toda la app
    currentUser = signal<AuthResponse | null>(null);

    login(credentials: any): Observable<AuthResponse> {
        return this.http.post<AuthResponse>('https://api.hunterlink.com/v1/auth/login', credentials)
            .pipe(
                tap(response => this.currentUser.set(response)) // Actualizamos el signal al recibir respuesta
            );
    }

    logout(): void {
        this.currentUser.set(null);
    }
}