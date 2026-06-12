import { Component } from '@angular/core';
import { IGX_BUTTON_GROUP_DIRECTIVES, IGX_CALENDAR_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-calendar-tab',
  imports: [IGX_BUTTON_GROUP_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_CALENDAR_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent],
  templateUrl: './learner-home-calendar-tab.component.html',
  styleUrls: ['./learner-home-calendar-tab.component.scss']
})
export class LearnerHomeCalendarTabComponent {
  public date: Date = new Date('11/20/2023 12:00:00');
}
