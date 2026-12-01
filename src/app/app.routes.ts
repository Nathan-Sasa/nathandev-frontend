import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'home',
        loadChildren: () => import('./features/home/home.routes').then(r => r.HomeRoutes)
    },
    {
        path: 'about',
        loadChildren: () => import('./features/about/about.routes').then(r => r.AboutRoutes)
    },


    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    }
];
