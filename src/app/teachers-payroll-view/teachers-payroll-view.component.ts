import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { PayrollDataType } from '../models/teachers-payroll/payroll-data-type';
import { TeachersPayrollService } from '../services/teachers-payroll.service';

@Component({
  selector: 'app-teachers-payroll-view',
  imports: [IGX_GRID_DIRECTIVES],
  templateUrl: './teachers-payroll-view.component.html',
  styleUrls: ['./teachers-payroll-view.component.scss']
})
export class TeachersPayrollViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public teachersPayrollPayrollData: PayrollDataType[] = [];

  constructor(
    public teachersPayrollService: TeachersPayrollService,
  ) {}


  ngOnInit() {
    this.teachersPayrollService.getPayrollData().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.teachersPayrollPayrollData = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
