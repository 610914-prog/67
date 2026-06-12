import { Routes } from '@angular/router';

import { MyCoursesViewComponent } from './my-courses-view.component';
import { LearnerHomeCoursesTabComponent } from './learner-home-courses-tab/learner-home-courses-tab.component';

export const routes: Routes = [
  { path: '', component: MyCoursesViewComponent, children: [
      { path: '', redirectTo: 'learner-home-courses-tab', pathMatch: 'full' },
      { path: 'learner-home-courses-tab', component: LearnerHomeCoursesTabComponent, data: { text: 'Learner-Home-Courses-Tab' } },
    ]
  },
];
