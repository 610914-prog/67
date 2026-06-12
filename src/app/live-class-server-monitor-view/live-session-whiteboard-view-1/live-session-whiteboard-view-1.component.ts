import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxAvatarComponent, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-live-session-whiteboard-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './live-session-whiteboard-view-1.component.html',
  styleUrls: ['./live-session-whiteboard-view-1.component.scss']
})
export class LiveSessionWhiteboardView1Component {
  public participantsListSelectedItem1?: string;
  public value?: string;
}
