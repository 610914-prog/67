import { Routes } from '@angular/router';

import { LiveClassServerMonitorViewComponent } from './live-class-server-monitor-view.component';
import { LiveClassView1Component } from './live-class-view-1/live-class-view-1.component';
import { LiveSessionWhiteboardView1Component } from './live-session-whiteboard-view-1/live-session-whiteboard-view-1.component';

export const routes: Routes = [
  { path: '', component: LiveClassServerMonitorViewComponent, children: [
      { path: '', redirectTo: 'live-class-view-1', pathMatch: 'full' },
      { path: 'live-class-view-1', component: LiveClassView1Component, data: { text: 'Live-Class-View-1' } },
      { path: 'live-session-whiteboard-view-1', component: LiveSessionWhiteboardView1Component, data: { text: 'Live-Session-Whiteboard-View-1' } },
    ]
  },
];
