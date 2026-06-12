import { Routes } from '@angular/router';

import { MasterViewComponent } from './master-view.component';
import { HomeViewComponent } from './home-view/home-view.component';
import { ServicesListViewComponent } from './services-list-view/services-list-view.component';
import { EditProfileViewComponent } from './edit-profile-view/edit-profile-view.component';
import { NetworkHomeViewComponent } from './network-home-view/network-home-view.component';
import { InviteByLinkViewComponent } from './invite-by-link-view/invite-by-link-view.component';
import { SetupOnlinePaymentsViewComponent } from './setup-online-payments-view/setup-online-payments-view.component';
import { AccountingDashboardViewComponent } from './accounting-dashboard-view/accounting-dashboard-view.component';
import { CreditsSummaryViewComponent } from './credits-summary-view/credits-summary-view.component';
import { LiveSessionsViewComponent } from './live-sessions-view/live-sessions-view.component';
import { AccountSettingsViewComponent } from './account-settings-view/account-settings-view.component';
import { UpcomingSessionsViewComponent } from './upcoming-sessions-view/upcoming-sessions-view.component';
import { CoursesListViewComponent } from './courses-list-view/courses-list-view.component';
import { CalendarViewComponent } from './calendar-view/calendar-view.component';
import { DriveViewComponent } from './drive-view/drive-view.component';
import { QuizzesTestsViewComponent } from './quizzes-tests-view/quizzes-tests-view.component';
import { CommunicationViewComponent } from './communication-view/communication-view.component';
import { SessionDetailsViewComponent } from './session-details-view/session-details-view.component';
import { SessionCountdownViewComponent } from './session-countdown-view/session-countdown-view.component';
import { LiveSessionWhiteboardViewComponent } from './live-session-whiteboard-view/live-session-whiteboard-view.component';

export const routes: Routes = [
  { path: '', component: MasterViewComponent, children: [
      { path: '', redirectTo: 'home-view', pathMatch: 'full' },
      { path: 'home-view', component: HomeViewComponent, data: { text: 'Home-View' } },
      { path: 'services-list-view', component: ServicesListViewComponent, data: { text: 'Services-List-View' } },
      { path: 'edit-profile-view', component: EditProfileViewComponent, data: { text: 'Edit-Profile-View' } },
      { path: 'network-home-view', component: NetworkHomeViewComponent, data: { text: 'Network-Home-View' } },
      { path: 'invite-by-link-view', component: InviteByLinkViewComponent, data: { text: 'Invite-By-Link-View' } },
      { path: 'setup-online-payments-view', component: SetupOnlinePaymentsViewComponent, data: { text: 'Setup-Online-Payments-View' } },
      { path: 'accounting-dashboard-view', component: AccountingDashboardViewComponent, data: { text: 'Accounting-Dashboard-View' } },
      { path: 'credits-summary-view', component: CreditsSummaryViewComponent, data: { text: 'Credits-Summary-View' } },
      { path: 'live-sessions-view', component: LiveSessionsViewComponent, data: { text: 'Live-Sessions-View' } },
      { path: 'account-settings-view', component: AccountSettingsViewComponent, data: { text: 'Account-Settings-View' } },
      { path: 'upcoming-sessions-view', component: UpcomingSessionsViewComponent, data: { text: 'Upcoming-Sessions-View' } },
      { path: 'courses-list-view', component: CoursesListViewComponent, data: { text: 'Courses-List-View' } },
      { path: 'calendar-view', component: CalendarViewComponent, data: { text: 'Calendar-View' } },
      { path: 'drive-view', component: DriveViewComponent, data: { text: 'Drive-View' } },
      { path: 'quizzes-tests-view', component: QuizzesTestsViewComponent, data: { text: 'Quizzes-Tests-View' } },
      { path: 'communication-view', component: CommunicationViewComponent, data: { text: 'Communication-View' } },
      { path: 'session-details-view', component: SessionDetailsViewComponent, data: { text: 'Session-Details-View' } },
      { path: 'session-countdown-view', component: SessionCountdownViewComponent, data: { text: 'Session-Countdown-View' } },
      { path: 'live-session-whiteboard-view', component: LiveSessionWhiteboardViewComponent, data: { text: 'Live-Session-Whiteboard-View' } },
      { path: 'upcoming-sessions-view-1', loadChildren: () => import('./upcoming-sessions-view-1/upcoming-sessions-view-1.routes').then(m => m.routes), data: { text: 'Upcoming-Sessions-View-1' } },
      { path: 'past-sessions-view', loadChildren: () => import('./past-sessions-view/past-sessions-view.routes').then(m => m.routes), data: { text: 'Past-Sessions-View' } },
      { path: 'learner-home-summary-view', loadChildren: () => import('./learner-home-summary-view/learner-home-summary-view.routes').then(m => m.routes), data: { text: 'Learner-Home-Summary-View' } },
      { path: 'learner-home-book-session-view', loadChildren: () => import('./learner-home-book-session-view/learner-home-book-session-view.routes').then(m => m.routes), data: { text: 'Learner-Home-Book-Session-View' } },
      { path: 'my-courses-view', loadChildren: () => import('./my-courses-view/my-courses-view.routes').then(m => m.routes), data: { text: 'My-Courses-View' } },
      { path: 'assignments-view', loadChildren: () => import('./assignments-view/assignments-view.routes').then(m => m.routes), data: { text: 'Assignments-View' } },
      { path: 'calendar-view-1', loadChildren: () => import('./calendar-view-1/calendar-view-1.routes').then(m => m.routes), data: { text: 'Calendar-View-1' } },
      { path: 'drive-view-1', loadChildren: () => import('./drive-view-1/drive-view-1.routes').then(m => m.routes), data: { text: 'Drive-View-1' } },
      { path: 'quizzes-tests-view-1', loadChildren: () => import('./quizzes-tests-view-1/quizzes-tests-view-1.routes').then(m => m.routes), data: { text: 'Quizzes-Tests-View-1' } },
      { path: 'communication-view-1', loadChildren: () => import('./communication-view-1/communication-view-1.routes').then(m => m.routes), data: { text: 'Communication-View-1' } },
    ]
  },
];
