import { Routes } from '@angular/router';

import { LearnerHomeBookSessionViewComponent } from './learner-home-book-session-view.component';
import { LearnerHomeBookSessionTabComponent } from './learner-home-book-session-tab/learner-home-book-session-tab.component';

export const routes: Routes = [
  { path: '', component: LearnerHomeBookSessionViewComponent, children: [
      { path: '', redirectTo: 'learner-home-book-session-tab', pathMatch: 'full' },
      { path: 'learner-home-book-session-tab', component: LearnerHomeBookSessionTabComponent, data: { text: 'Learner-Home-Book-Session-Tab' } },
    ]
  },
];
