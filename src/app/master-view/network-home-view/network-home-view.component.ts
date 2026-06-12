import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-network-home-view',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective],
  templateUrl: './network-home-view.component.html',
  styleUrls: ['./network-home-view.component.scss']
})
export class NetworkHomeViewComponent {}
