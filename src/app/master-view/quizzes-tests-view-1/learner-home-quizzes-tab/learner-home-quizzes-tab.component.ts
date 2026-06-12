import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-quizzes-tab',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent, FormsModule],
  templateUrl: './learner-home-quizzes-tab.component.html',
  styleUrls: ['./learner-home-quizzes-tab.component.scss']
})
export class LearnerHomeQuizzesTabComponent {
  public value?: string;
}
