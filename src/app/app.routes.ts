import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'home',
        loadChildren: () => import('./features/home/home.routes').then(r => r.HomeRoutes)
    },


    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    }
];
