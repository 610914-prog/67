import { Component } from '@angular/core';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES } from 'igniteui-angular';

@Component({
  selector: 'app-services-list-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES],
  templateUrl: './services-list-view.component.html',
  styleUrls: ['./services-list-view.component.scss']
})
export class ServicesListViewComponent {}
