import { Routes } from '@angular/router'

export const AboutRoutes: Routes = [
    {
        path: '',
        title: 'À propos',
        loadComponent: () => import('./page/about.component').then(m => m.AboutComponent)
    }
]