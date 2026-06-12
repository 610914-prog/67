import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StudentsType } from '../models/students/students-type';
import { Students } from '../static-data/students';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {
  public getStudents(): Observable<StudentsType[]> {
    return of(Students['StudentsType']);
  }
}
