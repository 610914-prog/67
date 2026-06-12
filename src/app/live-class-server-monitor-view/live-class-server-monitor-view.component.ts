import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES } from 'igniteui-angular';

@Component({
  selector: 'app-live-class-server-monitor-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, FormsModule],
  templateUrl: './live-class-server-monitor-view.component.html',
  styleUrls: ['./live-class-server-monitor-view.component.scss']
})
export class LiveClassServerMonitorViewComponent {
  public liveClassActivityListSelectedItem?: string;
  public value = 'Whiteboard data stream: [Teacher draws a circle] [Student draws a line]';
  public value1 = 'Recording started at 2023-11-21 09:00:00. Size: 10MB';
}
