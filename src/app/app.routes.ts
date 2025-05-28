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
    path: 'signup',
    loadComponent: () =>
      import('./auth/signup/signup.page').then((m) => m.SignupPage),
  },
  {
    path: 'signin',
    loadComponent: () =>
      import('./auth/signin/signin.page').then((m) => m.SigninPage),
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
  {
    path: 'profile-overview',
    loadComponent: () =>
      import('./profile/profile-overview/profile-overview.page').then(
        (m) => m.ProfileOverviewPage
      ),
  },
  {
    path: 'usersettings',
    loadComponent: () =>
      import('./profile/usersettings/usersettings.page').then(
        (m) => m.UsersettingsPage
      ),
  },
];
