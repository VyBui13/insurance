import { Routes } from '@angular/router';
import { MainLayout } from './shared/layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'customers',
        pathMatch: 'full',
      },
      {
        path: 'customers',
        loadComponent: () =>
          import(
            './features/customer/presentation/pages/customer-list.component'
          ).then((m) => m.CustomerListComponent),
      },
      // You can add more routes here (e.g., claims)
    ],
  },
  // Auth routes will be added here later, outside of MainLayout
];
