import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-past-tab',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './learner-home-past-tab.component.html',
  styleUrls: ['./learner-home-past-tab.component.scss']
})
export class LearnerHomePastTabComponent {
  public value?: string;
}
