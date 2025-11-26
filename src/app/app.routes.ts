import { Routes } from '@angular/router';
import { PropertyListComponent, PropertyDetailComponent } from './components';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/properties',
    pathMatch: 'full',
  },
  {
    path: 'properties',
    component: PropertyListComponent,
  },
  {
    path: 'properties/:id',
    component: PropertyDetailComponent,
  },
];
