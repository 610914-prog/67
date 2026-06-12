import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { QuizzesType } from '../models/quizzes-data/quizzes-type';
import { QuizzesData } from '../static-data/quizzes-data';

@Injectable({
  providedIn: 'root'
})
export class QuizzesDataService {
  public getQuizzes(): Observable<QuizzesType[]> {
    return of(QuizzesData['QuizzesType']);
  }
}
