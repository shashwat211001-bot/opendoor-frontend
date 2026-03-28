import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth-guard';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'listings',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'listings',
    loadComponent: () =>
      import('./listings/listing-list/listing-list').then(m => m.ListingListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'listings/create',
    loadComponent: () =>
      import('./listings/listing-create/listing-create').then(m => m.CreateListingComponent),
    canActivate: [authGuard]
  },
  {
    path: 'listings/:id',
    loadComponent: () =>
      import('./listings/listing-detail/listing-detail').then(m => m.ListingDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'enquiries',
    loadComponent: () =>
      import('./enquiries/enquiry-list/enquiry-list').then(m => m.EnquiryListComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'listings'
  }
];