import { Routes } from '@angular/router';

import { AssignmentsViewComponent } from './assignments-view.component';
import { LearnerHomeAssignmentsTabComponent } from './learner-home-assignments-tab/learner-home-assignments-tab.component';

export const routes: Routes = [
  { path: '', component: AssignmentsViewComponent, children: [
      { path: '', redirectTo: 'learner-home-assignments-tab', pathMatch: 'full' },
      { path: 'learner-home-assignments-tab', component: LearnerHomeAssignmentsTabComponent, data: { text: 'Learner-Home-Assignments-Tab' } },
    ]
  },
];
