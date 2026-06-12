import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { InvoicesTypeInvoices } from '../models/invoices/invoices-type-invoices';
import { Invoices } from '../static-data/invoices';

@Injectable({
  providedIn: 'root'
})
export class InvoicesService {
  public getInvoices(): Observable<InvoicesTypeInvoices[]> {
    return of(Invoices['InvoicesTypeInvoices']);
  }
}
