import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';

@Component({
  selector: 'app-communication-view',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxSnackbarComponent, IgxIconComponent, FormsModule],
  templateUrl: './communication-view.component.html',
  styleUrls: ['./communication-view.component.scss']
})
export class CommunicationViewComponent {
  public value?: string;
  public value1?: string;
}
