import { Component } from '@angular/core';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-account-settings-view',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent],
  templateUrl: './account-settings-view.component.html',
  styleUrls: ['./account-settings-view.component.scss']
})
export class AccountSettingsViewComponent {}
