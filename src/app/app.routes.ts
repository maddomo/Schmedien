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
    path: 'media-list',
    loadComponent: () =>
      import('./medialist/media-list/media-list.page').then(
        (m) => m.MediaListPage
      ),
  },
];
