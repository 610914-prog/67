import { Component } from '@angular/core';
import { IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';

@Component({
  selector: 'app-calendar-view-page',
  imports: [IGX_CALENDAR_DIRECTIVES],
  templateUrl: './calendar-view-page.component.html',
  styleUrls: ['./calendar-view-page.component.scss']
})
export class CalendarViewPageComponent {
  public date: Date = new Date('11/20/2023 12:00:00');
}
