import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TeachersType } from '../models/teachers/teachers-type';
import { Teachers } from '../static-data/teachers';

@Injectable({
  providedIn: 'root'
})
export class TeachersService {
  public getTeachers(): Observable<TeachersType[]> {
    return of(Teachers['TeachersType']);
  }
}
