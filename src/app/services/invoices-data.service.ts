import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { InvoicesType } from '../models/invoices-data/invoices-type';
import { InvoicesData } from '../static-data/invoices-data';

@Injectable({
  providedIn: 'root'
})
export class InvoicesDataService {
  public getInvoices(): Observable<InvoicesType[]> {
    return of(InvoicesData['InvoicesType']);
  }
}
