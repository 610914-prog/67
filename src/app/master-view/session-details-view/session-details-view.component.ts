import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-session-details-view',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent, RouterLink, FormsModule],
  templateUrl: './session-details-view.component.html',
  styleUrls: ['./session-details-view.component.scss']
})
export class SessionDetailsViewComponent {
  public value = 'https://merithub.com/session/instructor/xyz';
  public value1 = 'https://merithub.com/session/moderator/abc';
  public value2 = 'https://merithub.com/session/learner/123';
}
