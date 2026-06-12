import { Component } from '@angular/core';
import { IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-admin-dashboard-view',
  imports: [IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent],
  templateUrl: './admin-dashboard-view.component.html',
  styleUrls: ['./admin-dashboard-view.component.scss']
})
export class AdminDashboardViewComponent {}
