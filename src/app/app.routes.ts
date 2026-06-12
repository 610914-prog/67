import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { SessionsView1Component } from './sessions-view-1/sessions-view-1.component';
import { CalendarViewPageComponent } from './calendar-view-page/calendar-view-page.component';
import { QuizzesViewPageComponent } from './quizzes-view-page/quizzes-view-page.component';
import { DriveViewPageComponent } from './drive-view-page/drive-view-page.component';
import { CoursesView1Component } from './courses-view-1/courses-view-1.component';
import { CommunicationViewPageComponent } from './communication-view-page/communication-view-page.component';
import { CalendarView3Component } from './calendar-view-3/calendar-view-3.component';
import { SettingsViewComponent } from './settings-view/settings-view.component';
import { InvoiceManagementViewComponent } from './invoice-management-view/invoice-management-view.component';
import { ServerMonitorViewComponent } from './server-monitor-view/server-monitor-view.component';
import { DashboardView2Component } from './dashboard-view-2/dashboard-view-2.component';
import { LiveClassViewComponent } from './live-class-view/live-class-view.component';
import { QuizzesTestsView3Component } from './quizzes-tests-view-3/quizzes-tests-view-3.component';
import { LoginView1Component } from './login-view-1/login-view-1.component';
import { SessionsView2Component } from './sessions-view-2/sessions-view-2.component';
import { DriveView3Component } from './drive-view-3/drive-view-3.component';
import { CommunicationView3Component } from './communication-view-3/communication-view-3.component';
import { ProfileViewComponent } from './profile-view/profile-view.component';
import { CoursesView2Component } from './courses-view-2/courses-view-2.component';
import { CreateInvoiceView1Component } from './create-invoice-view-1/create-invoice-view-1.component';
import { PaymentGatewayViewComponent } from './payment-gateway-view/payment-gateway-view.component';
import { TeachersPayrollViewComponent } from './teachers-payroll-view/teachers-payroll-view.component';
import { StudentSessionCreditViewComponent } from './student-session-credit-view/student-session-credit-view.component';
import { NewLoginViewComponent } from './new-login-view/new-login-view.component';
import { AdminStudentsViewComponent } from './admin-students-view/admin-students-view.component';
import { AdminDashboardViewPageComponent } from './admin-dashboard-view-page/admin-dashboard-view-page.component';
import { StudentProfileViewComponent } from './student-profile-view/student-profile-view.component';
import { StudentDashboardViewComponent } from './student-dashboard-view/student-dashboard-view.component';
import { StudentCoursesViewComponent } from './student-courses-view/student-courses-view.component';
import { TeacherPortalComponent } from './teacher-portal/teacher-portal.component';
import { TeacherDashboardViewComponent } from './teacher-dashboard-view/teacher-dashboard-view.component';
import { TeacherStudentsViewComponent } from './teacher-students-view/teacher-students-view.component';
import { StudentPortalComponent } from './student-portal/student-portal.component';
import { AdminPortalComponent } from './admin-portal/admin-portal.component';
import { AdminSettingsViewComponent } from './admin-settings-view/admin-settings-view.component';
import { TeacherProfileView1Component } from './teacher-profile-view-1/teacher-profile-view-1.component';
import { NewSignUpViewComponent } from './new-sign-up-view/new-sign-up-view.component';
import { StudentAssignmentsView1Component } from './student-assignments-view-1/student-assignments-view-1.component';
import { AdminTeachersView1Component } from './admin-teachers-view-1/admin-teachers-view-1.component';
import { TeacherAssignmentsView1Component } from './teacher-assignments-view-1/teacher-assignments-view-1.component';

export const routes: Routes = [
  { path: '', redirectTo: 'new-login-view', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'master-view', loadChildren: () => import('./master-view/master-view.routes').then(m => m.routes), data: { text: 'Master-View' } },
  { path: 'login-view', loadChildren: () => import('./login-view/login-view.routes').then(m => m.routes), data: { text: 'Login-View' } },
  { path: 'dashboard-view-1', loadChildren: () => import('./dashboard-view-1/dashboard-view-1.routes').then(m => m.routes), data: { text: 'Dashboard-View-1' } },
  { path: 'sessions-view-1', component: SessionsView1Component, data: { text: 'Sessions-View-1' } },
  { path: 'calendar-view-page', component: CalendarViewPageComponent, data: { text: 'Calendar-View-Page' } },
  { path: 'quizzes-view-page', component: QuizzesViewPageComponent, data: { text: 'Quizzes-View-Page' } },
  { path: 'drive-view-page', component: DriveViewPageComponent, data: { text: 'Drive-View-Page' } },
  { path: 'courses-view-1', component: CoursesView1Component, data: { text: 'Courses-View-1' } },
  { path: 'communication-view-page', component: CommunicationViewPageComponent, data: { text: 'Communication-View-Page' } },
  { path: 'calendar-view-3', component: CalendarView3Component, data: { text: 'Calendar-View-3' } },
  { path: 'settings-view', component: SettingsViewComponent, data: { text: 'Settings-View' } },
  { path: 'invoice-management-view', component: InvoiceManagementViewComponent, data: { text: 'Invoice-Management-View' } },
  { path: 'server-monitor-view', component: ServerMonitorViewComponent, data: { text: 'Server-Monitor-View' } },
  { path: 'dashboard-view-2', component: DashboardView2Component, data: { text: 'Dashboard-View-2' } },
  { path: 'live-class-view', component: LiveClassViewComponent, data: { text: 'Live-Class-View' } },
  { path: 'create-invoice-view', loadChildren: () => import('./create-invoice-view/create-invoice-view.routes').then(m => m.routes), data: { text: 'Create-Invoice-View' } },
  { path: 'quizzes-tests-view-3', component: QuizzesTestsView3Component, data: { text: 'Quizzes-Tests-View-3' } },
  { path: 'login-view-1', component: LoginView1Component, data: { text: 'Login-View-1' } },
  { path: 'sessions-view-2', component: SessionsView2Component, data: { text: 'Sessions-View-2' } },
  { path: 'drive-view-3', component: DriveView3Component, data: { text: 'Drive-View-3' } },
  { path: 'communication-view-3', component: CommunicationView3Component, data: { text: 'Communication-View-3' } },
  { path: 'profile-view', component: ProfileViewComponent, data: { text: 'Profile-View' } },
  { path: 'courses-view-2', component: CoursesView2Component, data: { text: 'Courses-View-2' } },
  { path: 'master-view-1', loadChildren: () => import('./master-view-1/master-view-1.routes').then(m => m.routes), data: { text: 'Master-View-1' } },
  { path: 'create-invoice-view-1', component: CreateInvoiceView1Component, data: { text: 'Create-Invoice-View-1' } },
  { path: 'payment-gateway-view', component: PaymentGatewayViewComponent, data: { text: 'Payment-Gateway-View' } },
  { path: 'teachers-payroll-view', component: TeachersPayrollViewComponent, data: { text: 'Teachers-Payroll-View' } },
  { path: 'live-class-server-monitor-view', loadChildren: () => import('./live-class-server-monitor-view/live-class-server-monitor-view.routes').then(m => m.routes), data: { text: 'Live-Class-Server-Monitor-View' } },
  { path: 'student-session-credit-view', component: StudentSessionCreditViewComponent, data: { text: 'Student-Session-Credit-View' } },
  { path: 'new-login-view', component: NewLoginViewComponent, data: { text: 'New-Login-View' } },
  { path: 'admin-students-view', component: AdminStudentsViewComponent, data: { text: 'Admin-Students-View' } },
  { path: 'admin-dashboard-view-page', component: AdminDashboardViewPageComponent, data: { text: 'Admin-Dashboard-View-Page' } },
  { path: 'student-profile-view', component: StudentProfileViewComponent, data: { text: 'Student-Profile-View' } },
  { path: 'student-dashboard-view', component: StudentDashboardViewComponent, data: { text: 'Student-Dashboard-View' } },
  { path: 'student-courses-view', component: StudentCoursesViewComponent, data: { text: 'Student-Courses-View' } },
  { path: 'teacher-portal', component: TeacherPortalComponent, data: { text: 'Teacher-Portal' } },
  { path: 'teacher-dashboard-view', component: TeacherDashboardViewComponent, data: { text: 'Teacher-Dashboard-View' } },
  { path: 'teacher-students-view', component: TeacherStudentsViewComponent, data: { text: 'Teacher-Students-View' } },
  { path: 'student-portal', component: StudentPortalComponent, data: { text: 'Student-Portal' } },
  { path: 'admin-portal', component: AdminPortalComponent, data: { text: 'Admin-Portal' } },
  { path: 'admin-settings-view', component: AdminSettingsViewComponent, data: { text: 'Admin-Settings-View' } },
  { path: 'forgot-password-view', loadChildren: () => import('./forgot-password-view/forgot-password-view.routes').then(m => m.routes), data: { text: 'Forgot-Password-View' } },
  { path: 'teacher-profile-view-1', component: TeacherProfileView1Component, data: { text: 'Teacher-Profile-View-1' } },
  { path: 'new-sign-up-view', component: NewSignUpViewComponent, data: { text: 'New-Sign-Up-View' } },
  { path: 'student-assignments-view-1', component: StudentAssignmentsView1Component, data: { text: 'Student-Assignments-View-1' } },
  { path: 'admin-teachers-view-1', component: AdminTeachersView1Component, data: { text: 'Admin-Teachers-View-1' } },
  { path: 'teacher-assignments-view-1', component: TeacherAssignmentsView1Component, data: { text: 'Teacher-Assignments-View-1' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
