import { Component, signal, inject } from '@angular/core'; // 1. Importa inject
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../auth'; // Importación corta estilo 2025

@Component({
  selector: 'login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  // 2. Inyectamos FormBuilder directamente como una propiedad
  private fb = inject(FormBuilder);
  private authService = inject(AuthService); // Inyectamos el nuevo servicio

  showPassword = signal(false);
  isLoading = signal(false); // Signal para manejar el estado visual del botón

  // 3. Ahora sí puedes usar 'this.fb' aquí sin errores
  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // Ya no necesitas el constructor vacío

  togglePassword(): void {
    this.showPassword.update(prev => !prev);
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);

      this.authService.login(this.loginForm.getRawValue()).subscribe({
        next: (response) => {
          console.log('¡Bienvenido a Hunterlink!', response);
          this.isLoading.set(false);
          // Aquí podrías usar el Router para ir al Dashboard
        },
        error: (err) => {
          console.error('Error en el login', err);
          this.isLoading.set(false);
        }
      });
    }
  }
}