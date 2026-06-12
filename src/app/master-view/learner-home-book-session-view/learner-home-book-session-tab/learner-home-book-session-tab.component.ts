import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-book-session-tab',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './learner-home-book-session-tab.component.html',
  styleUrls: ['./learner-home-book-session-tab.component.scss']
})
export class LearnerHomeBookSessionTabComponent {
  public value?: string;
}
