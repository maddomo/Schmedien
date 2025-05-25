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
    loadComponent: () => import('./medialist/media-list/media-list.page').then( m => m.MediaListPage)
  },
  {
    path: 'upload-step1',
    loadComponent: () => import('./mediaupload/upload-step1/upload-step1.page').then( m => m.UploadStep1Page)
  },
  {
    path: 'upload-step2',
    loadComponent: () => import('./mediaupload/upload-step2/upload-step2.page').then( m => m.UploadStep2Page)
  },
];
