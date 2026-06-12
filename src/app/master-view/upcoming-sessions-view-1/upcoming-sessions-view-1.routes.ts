import { Routes } from '@angular/router';

import { UpcomingSessionsView1Component } from './upcoming-sessions-view-1.component';
import { LearnerHomeUpcomingTabComponent } from './learner-home-upcoming-tab/learner-home-upcoming-tab.component';

export const routes: Routes = [
  { path: '', component: UpcomingSessionsView1Component, children: [
      { path: '', redirectTo: 'learner-home-upcoming-tab', pathMatch: 'full' },
      { path: 'learner-home-upcoming-tab', component: LearnerHomeUpcomingTabComponent, data: { text: 'Learner-Home-Upcoming-Tab' } },
    ]
  },
];
