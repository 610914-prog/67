import { Routes } from '@angular/router';

import { DashboardView1Component } from './dashboard-view-1.component';
import { DashboardPageContentComponent } from './dashboard-page-content/dashboard-page-content.component';

export const routes: Routes = [
  { path: '', component: DashboardView1Component, children: [
      { path: '', redirectTo: 'dashboard-page-content', pathMatch: 'full' },
      { path: 'dashboard-page-content', component: DashboardPageContentComponent, data: { text: 'Dashboard-Page-Content' } },
    ]
  },
];
