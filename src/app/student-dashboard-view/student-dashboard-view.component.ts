import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-student-dashboard-view',
  imports: [IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './student-dashboard-view.component.html',
  styleUrls: ['./student-dashboard-view.component.scss']
})
export class StudentDashboardViewComponent {
  public studentRecentActivityListSelectedItem?: string;
}
