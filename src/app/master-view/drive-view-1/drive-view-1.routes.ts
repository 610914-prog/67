import { Routes } from '@angular/router';

import { DriveView1Component } from './drive-view-1.component';
import { LearnerHomeDriveTabComponent } from './learner-home-drive-tab/learner-home-drive-tab.component';

export const routes: Routes = [
  { path: '', component: DriveView1Component, children: [
      { path: '', redirectTo: 'learner-home-drive-tab', pathMatch: 'full' },
      { path: 'learner-home-drive-tab', component: LearnerHomeDriveTabComponent, data: { text: 'Learner-Home-Drive-Tab' } },
    ]
  },
];
