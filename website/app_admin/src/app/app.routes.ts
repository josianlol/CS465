import { Routes } from '@angular/router';

import { TripListing } from './trip-listing/trip-listing';
import { Login } from './login/login';

export const routes: Routes = [
  {
    path: '',
    component: TripListing,
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: '**',
    redirectTo: ''
  }
];