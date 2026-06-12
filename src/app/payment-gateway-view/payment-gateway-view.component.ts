import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-payment-gateway-view',
  imports: [IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective],
  templateUrl: './payment-gateway-view.component.html',
  styleUrls: ['./payment-gateway-view.component.scss']
})
export class PaymentGatewayViewComponent {}
