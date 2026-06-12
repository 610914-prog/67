import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CreditsDataType } from '../models/student-credits/credits-data-type';
import { StudentCredits } from '../static-data/student-credits';

@Injectable({
  providedIn: 'root'
})
export class StudentCreditsService {
  public getCreditsData(): Observable<CreditsDataType[]> {
    return of(StudentCredits['CreditsDataType']);
  }
}
