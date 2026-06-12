import { Routes } from '@angular/router';

import { CommunicationView1Component } from './communication-view-1.component';
import { LearnerHomeCommunicationTabComponent } from './learner-home-communication-tab/learner-home-communication-tab.component';

export const routes: Routes = [
  { path: '', component: CommunicationView1Component, children: [
      { path: '', redirectTo: 'learner-home-communication-tab', pathMatch: 'full' },
      { path: 'learner-home-communication-tab', component: LearnerHomeCommunicationTabComponent, data: { text: 'Learner-Home-Communication-Tab' } },
    ]
  },
];
