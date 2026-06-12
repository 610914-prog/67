import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CoursesTypeCourses } from '../models/courses/courses-type-courses';
import { Courses } from '../static-data/courses';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  public getCourses(): Observable<CoursesTypeCourses[]> {
    return of(Courses['CoursesTypeCourses']);
  }
}
