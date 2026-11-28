import { Routes } from "@angular/router";

export const HomeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./page/home.component').then(m => m.HomeComponent)
    }
]