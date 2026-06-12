import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_DATE_PICKER_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { InvoicesType } from '../models/invoices-data/invoices-type';
import { InvoicesDataService } from '../services/invoices-data.service';

@Component({
  selector: 'app-invoice-management-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_DATE_PICKER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './invoice-management-view.component.html',
  styleUrls: ['./invoice-management-view.component.scss']
})
export class InvoiceManagementViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public invoicesDataInvoices: InvoicesType[] = [];

  constructor(
    public invoicesDataService: InvoicesDataService,
  ) {}


  ngOnInit() {
    this.invoicesDataService.getInvoices().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.invoicesDataInvoices = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
