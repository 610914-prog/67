import { Component } from '@angular/core';
import { IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';

@Component({
  selector: 'app-calendar-view-2',
  imports: [IGX_CALENDAR_DIRECTIVES],
  templateUrl: './calendar-view-2.component.html',
  styleUrls: ['./calendar-view-2.component.scss']
})
export class CalendarView2Component {
  public date: Date = new Date('11/20/2023 12:00:00');
}
