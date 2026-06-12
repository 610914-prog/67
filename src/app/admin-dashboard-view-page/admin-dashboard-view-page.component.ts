import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-admin-dashboard-view-page',
  imports: [IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective],
  templateUrl: './admin-dashboard-view-page.component.html',
  styleUrls: ['./admin-dashboard-view-page.component.scss']
})
export class AdminDashboardViewPageComponent {}
