import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CoursesType } from '../models/courses-data/courses-type';
import { CoursesData } from '../static-data/courses-data';

@Injectable({
  providedIn: 'root'
})
export class CoursesDataService {
  public getCourses(): Observable<CoursesType[]> {
    return of(CoursesData['CoursesType']);
  }
}
