import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-communication-tab',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent, FormsModule],
  templateUrl: './learner-home-communication-tab.component.html',
  styleUrls: ['./learner-home-communication-tab.component.scss']
})
export class LearnerHomeCommunicationTabComponent {
  public value?: string;
  public value1?: string;
}
