import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PayrollDataType } from '../models/teachers-payroll/payroll-data-type';
import { TeachersPayroll } from '../static-data/teachers-payroll';

@Injectable({
  providedIn: 'root'
})
export class TeachersPayrollService {
  public getPayrollData(): Observable<PayrollDataType[]> {
    return of(TeachersPayroll['PayrollDataType']);
  }
}
