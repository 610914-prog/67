import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GetPaymentHistoryType } from '../models/payment-history/get-payment-history-type';
import { PaymentHistory } from '../static-data/payment-history';

@Injectable({
  providedIn: 'root'
})
export class PaymentHistoryService {
  public getGetPaymentHistory(): Observable<GetPaymentHistoryType[]> {
    return of(PaymentHistory['GetPaymentHistoryType']);
  }
}
