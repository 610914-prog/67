import { Routes } from '@angular/router';

import { AdminHomeViewComponent } from './admin-home-view.component';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { SessionsViewComponent } from './sessions-view/sessions-view.component';
import { CoursesViewComponent } from './courses-view/courses-view.component';
import { CalendarView2Component } from './calendar-view-2/calendar-view-2.component';
import { DriveView2Component } from './drive-view-2/drive-view-2.component';
import { QuizzesTestsView2Component } from './quizzes-tests-view-2/quizzes-tests-view-2.component';
import { CommunicationView2Component } from './communication-view-2/communication-view-2.component';
import { InvoiceViewComponent } from './invoice-view/invoice-view.component';
import { TeachersViewComponent } from './teachers-view/teachers-view.component';
import { StudentsViewComponent } from './students-view/students-view.component';
import { AdminDashboardViewComponent } from './admin-dashboard-view/admin-dashboard-view.component';

export const routes: Routes = [
  { path: '', component: AdminHomeViewComponent, children: [
      { path: '', redirectTo: 'dashboard-view', pathMatch: 'full' },
      { path: 'dashboard-view', component: DashboardViewComponent, data: { text: 'Dashboard-View' } },
      { path: 'sessions-view', component: SessionsViewComponent, data: { text: 'Sessions-View' } },
      { path: 'courses-view', component: CoursesViewComponent, data: { text: 'Courses-View' } },
      { path: 'calendar-view-2', component: CalendarView2Component, data: { text: 'Calendar-View-2' } },
      { path: 'drive-view-2', component: DriveView2Component, data: { text: 'Drive-View-2' } },
      { path: 'quizzes-tests-view-2', component: QuizzesTestsView2Component, data: { text: 'Quizzes-Tests-View-2' } },
      { path: 'communication-view-2', component: CommunicationView2Component, data: { text: 'Communication-View-2' } },
      { path: 'invoice-view', component: InvoiceViewComponent, data: { text: 'Invoice-View' } },
      { path: 'teachers-view', component: TeachersViewComponent, data: { text: 'Teachers-View' } },
      { path: 'students-view', component: StudentsViewComponent, data: { text: 'Students-View' } },
      { path: 'admin-dashboard-view', component: AdminDashboardViewComponent, data: { text: 'Admin-Dashboard-View' } },
    ]
  },
];
