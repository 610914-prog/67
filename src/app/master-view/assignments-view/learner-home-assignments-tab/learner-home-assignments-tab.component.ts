import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-assignments-tab',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent, FormsModule],
  templateUrl: './learner-home-assignments-tab.component.html',
  styleUrls: ['./learner-home-assignments-tab.component.scss']
})
export class LearnerHomeAssignmentsTabComponent {
  public value?: string;
}
