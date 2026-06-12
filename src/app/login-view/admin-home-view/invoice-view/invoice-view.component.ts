import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_DATE_PICKER_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { InvoicesTypeInvoices } from '../../../models/invoices/invoices-type-invoices';
import { InvoicesService } from '../../../services/invoices.service';

@Component({
  selector: 'app-invoice-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_DATE_PICKER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxButtonDirective, IgxIconComponent, RouterLink, FormsModule],
  templateUrl: './invoice-view.component.html',
  styleUrls: ['./invoice-view.component.scss']
})
export class InvoiceViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public invoicesInvoices: InvoicesTypeInvoices[] = [];

  constructor(
    public invoicesService: InvoicesService,
  ) {}


  ngOnInit() {
    this.invoicesService.getInvoices().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.invoicesInvoices = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
