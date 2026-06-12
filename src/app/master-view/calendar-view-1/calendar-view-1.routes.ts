import { Routes } from '@angular/router';

import { CalendarView1Component } from './calendar-view-1.component';
import { LearnerHomeCalendarTabComponent } from './learner-home-calendar-tab/learner-home-calendar-tab.component';

export const routes: Routes = [
  { path: '', component: CalendarView1Component, children: [
      { path: '', redirectTo: 'learner-home-calendar-tab', pathMatch: 'full' },
      { path: 'learner-home-calendar-tab', component: LearnerHomeCalendarTabComponent, data: { text: 'Learner-Home-Calendar-Tab' } },
    ]
  },
];
