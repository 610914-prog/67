import { Routes } from '@angular/router';

import { LoginViewComponent } from './login-view.component';

export const routes: Routes = [
  { path: '', component: LoginViewComponent, children: [
      { path: '', redirectTo: 'admin-home-view', pathMatch: 'full' },
      { path: 'admin-home-view', loadChildren: () => import('./admin-home-view/admin-home-view.routes').then(m => m.routes), data: { text: 'Admin-Home-View' } },
    ]
  },
];
