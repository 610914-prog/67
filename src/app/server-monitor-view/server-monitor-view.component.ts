import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent } from 'igniteui-angular';

@Component({
  selector: 'app-server-monitor-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, FormsModule],
  templateUrl: './server-monitor-view.component.html',
  styleUrls: ['./server-monitor-view.component.scss']
})
export class ServerMonitorViewComponent {
  public userActivityListSelectedItem?: string;
  public value = '[2023-11-20 08:59:01] INFO: User 'John Doe' logged in.
            [2023-11-20 09:00:15] INFO: Session 'Algebra Basics' started.
            [2023-11-20 09:00:30] INFO: User 'Jane Smith' joined session 'Algebra Basics'.
            [2023-11-20 09:01:05] WARN: High network latency detected for user 'Jane Smith'.';
}
