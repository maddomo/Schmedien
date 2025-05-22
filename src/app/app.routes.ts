import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard-list',
    loadComponent: () =>
      import('./dashboard/dashboard-list/dashboard-list.page').then(
        (m) => m.DashboardListPage
      ),
  },
];
