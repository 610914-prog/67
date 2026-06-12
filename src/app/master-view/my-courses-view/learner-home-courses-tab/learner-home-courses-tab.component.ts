import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-courses-tab',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent, FormsModule],
  templateUrl: './learner-home-courses-tab.component.html',
  styleUrls: ['./learner-home-courses-tab.component.scss']
})
export class LearnerHomeCoursesTabComponent {
  public value?: string;
}
