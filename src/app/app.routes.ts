import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'dashboard-list',
    pathMatch: 'full',
  },
  {
    path: 'dashboard-list',
    loadComponent: () =>
      import('./dashboard/dashboard-list/dashboard-list.page').then(
        (m) => m.DashboardListPage
      ),
  },
  {
    path: 'tags-picker',
    loadComponent: () =>
      import('./dashboard/filtertags/tags-picker/tags-picker.page').then(
        (m) => m.TagsPickerPage
      ),
  },
  {
    path: 'media-list',
    loadComponent: () =>
      import('./medialist/media-list/media-list.page').then(
        (m) => m.MediaListPage
      ),
  },
];
