import { Routes } from '@angular/router';

import { QuizzesTestsView1Component } from './quizzes-tests-view-1.component';
import { LearnerHomeQuizzesTabComponent } from './learner-home-quizzes-tab/learner-home-quizzes-tab.component';

export const routes: Routes = [
  { path: '', component: QuizzesTestsView1Component, children: [
      { path: '', redirectTo: 'learner-home-quizzes-tab', pathMatch: 'full' },
      { path: 'learner-home-quizzes-tab', component: LearnerHomeQuizzesTabComponent, data: { text: 'Learner-Home-Quizzes-Tab' } },
    ]
  },
];
