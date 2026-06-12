import { Component } from '@angular/core';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent } from 'igniteui-angular';

@Component({
  selector: 'app-admin-settings-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent],
  templateUrl: './admin-settings-view-1.component.html',
  styleUrls: ['./admin-settings-view-1.component.scss']
})
export class AdminSettingsView1Component {}
