import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { GetPaymentHistoryType } from '../../models/payment-history/get-payment-history-type';
import { PaymentHistoryService } from '../../services/payment-history.service';

@Component({
  selector: 'app-setup-online-payments-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './setup-online-payments-view.component.html',
  styleUrls: ['./setup-online-payments-view.component.scss']
})
export class SetupOnlinePaymentsViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value = 'EOBFZtXcgdm8ZIpMuvtQHpn1VIgXSEmysiT6qiL0IY6U3gdJpeS6pd0Oky4rVAuwI2Z-0hBFDtu0KV2i';
  public paymentHistoryGetPaymentHistory: GetPaymentHistoryType[] = [];

  constructor(
    public paymentHistoryService: PaymentHistoryService,
  ) {}


  ngOnInit() {
    this.paymentHistoryService.getGetPaymentHistory().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.paymentHistoryGetPaymentHistory = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
