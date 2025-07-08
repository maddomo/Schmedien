import { Routes } from '@angular/router';
import { TradePage } from './trade/trade.page';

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
  {
    path: 'upload-step2',
    loadComponent: () =>
      import('./mediaupload/upload-step2/upload-step2.page').then(
        (m) => m.UploadStep2Page
      ),
  },
  {
    path: 'chat',
    loadComponent: () =>
      import('./trade/chat/chat.page').then((m) => m.ChatPage),
  },
  {
    path: 'landingpage',
    loadComponent: () =>
      import('./landingpage/landingpage.page').then((m) => m.LandingpagePage),
  },
  {
    path: 'media-list-details',
    loadComponent: () =>
      import('./medialist/media-list-details/media-list-details.page').then(
        (m) => m.MediaListDetailsPage
      ),
  },
  {
    path: 'media-details',
    loadComponent: () =>
      import('./mediadetails/media-details/media-details.page').then(
        (m) => m.MediaDetailsPage
      ),
  },
  {
    path: 'offer-upload',
    loadComponent: () =>
      import('./trade/offer-upload/offer-upload.page').then(
        (m) => m.OfferUploadPage
      ),
  },
  {
    path: 'review-details',
    loadComponent: () =>
      import('./reviewdetails/review-details/review-details.page').then(
        (m) => m.ReviewDetailsPage
      ),
  },
  {
    path: 'review-edit',
    loadComponent: () =>
      import('./reviewdetails/review-edit/review-edit.page').then(
        (m) => m.ReviewEditPage
      ),
  },
  {
    path: 'select-type',
    loadComponent: () =>
      import('./mediaupload/select-type/select-type.page').then(
        (m) => m.SelectTypePage
      ),
  },
  {
    path: 'search-media',
    loadComponent: () =>
      import('./mediaupload/search-media/search-media.page').then(
        (m) => m.SearchMediaPage
      ),
  },

  {
    path: 'media-details-upload',
    loadComponent: () =>
      import(
        './mediaupload/media-details-upload/media-details-upload.page'
      ).then((m) => m.MediaDetailsUploadPage),
  },
  {
    path: 'trade',
    component: TradePage,
    children: [
      {
        path: 'trade-list',
        loadComponent: () =>
          import('./trade/trade-list/trade-list.page').then(
            (m) => m.TradeListPage
          ),
      },
      {
        path: 'my-requests',
        loadComponent: () =>
          import('./trade/my-requests/my-requests.page').then(
            (m) => m.MyRequestsPage
          ),
      },
      {
        path: 'chat-list',
        loadComponent: () =>
          import('./trade/chat-list/chat-list.page').then(
            (m) => m.ChatListPage
          ),
      },
      {
        path: '',
        redirectTo: '/trade/trade-list',
        pathMatch: 'full',
      },
    ],
  },
];
