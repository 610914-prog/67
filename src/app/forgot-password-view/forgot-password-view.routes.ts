import { Routes } from '@angular/router';

import { ForgotPasswordViewComponent } from './forgot-password-view.component';
import { TeacherPortalViewComponent } from './teacher-portal-view/teacher-portal-view.component';
import { AdminPortalViewComponent } from './admin-portal-view/admin-portal-view.component';

export const routes: Routes = [
  { path: '', component: ForgotPasswordViewComponent, children: [
      { path: '', redirectTo: 'student-portal-view', pathMatch: 'full' },
      { path: 'student-portal-view', loadChildren: () => import('./student-portal-view/student-portal-view.routes').then(m => m.routes), data: { text: 'Student-Portal-View' } },
      { path: 'teacher-portal-view', component: TeacherPortalViewComponent, data: { text: 'Teacher-Portal-View' } },
      { path: 'admin-portal-view', component: AdminPortalViewComponent, data: { text: 'Admin-Portal-View' } },
    ]
  },
];
