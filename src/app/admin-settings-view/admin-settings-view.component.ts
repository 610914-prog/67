import { Component } from '@angular/core';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent } from 'igniteui-angular';

@Component({
  selector: 'app-admin-settings-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent],
  templateUrl: './admin-settings-view.component.html',
  styleUrls: ['./admin-settings-view.component.scss']
})
export class AdminSettingsViewComponent {}
