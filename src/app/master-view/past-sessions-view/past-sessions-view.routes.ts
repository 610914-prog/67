import { Routes } from '@angular/router';

import { PastSessionsViewComponent } from './past-sessions-view.component';
import { LearnerHomePastTabComponent } from './learner-home-past-tab/learner-home-past-tab.component';

export const routes: Routes = [
  { path: '', component: PastSessionsViewComponent, children: [
      { path: '', redirectTo: 'learner-home-past-tab', pathMatch: 'full' },
      { path: 'learner-home-past-tab', component: LearnerHomePastTabComponent, data: { text: 'Learner-Home-Past-Tab' } },
    ]
  },
];
