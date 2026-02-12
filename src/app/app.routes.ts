import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';

export const routes: Routes = [
    // 1) LOGIN (ruta separada)
    {
        path: 'auth',
        loadComponent: () =>
            import('./auth/login/login').then(m => m.LoginComponent),
    },

    // 2) APP (con layout) - Página principal
    {
        path: '',
        component: Shell,
        children: [
            {
                path: 'vacantes',
                loadComponent: () =>
                    import('./pages/vacantes/vacantes').then(m => m.Vacantes),
            },
            // Redirigir la raíz a vacantes
            { path: '', pathMatch: 'full', redirectTo: 'vacantes' },
        ],
    },

    // 3) fallback - redirigir a vacantes
    { path: '**', redirectTo: 'vacantes' },
]; 
