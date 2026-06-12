import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-dashboard-view',
  imports: [IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './teacher-dashboard-view.component.html',
  styleUrls: ['./teacher-dashboard-view.component.scss']
})
export class TeacherDashboardViewComponent {
  public teacherRecentActivityListSelectedItem?: string;
}
