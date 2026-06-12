import { Routes } from '@angular/router';

import { LearnerHomeSummaryViewComponent } from './learner-home-summary-view.component';
import { LearnerHomeSummaryTabComponent } from './learner-home-summary-tab/learner-home-summary-tab.component';

export const routes: Routes = [
  { path: '', component: LearnerHomeSummaryViewComponent, children: [
      { path: '', redirectTo: 'learner-home-summary-tab', pathMatch: 'full' },
      { path: 'learner-home-summary-tab', component: LearnerHomeSummaryTabComponent, data: { text: 'Learner-Home-Summary-Tab' } },
    ]
  },
];
