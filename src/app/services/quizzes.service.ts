import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { QuizzesTypeQuizzes } from '../models/quizzes/quizzes-type-quizzes';
import { Quizzes } from '../static-data/quizzes';

@Injectable({
  providedIn: 'root'
})
export class QuizzesService {
  public getQuizzes(): Observable<QuizzesTypeQuizzes[]> {
    return of(Quizzes['QuizzesTypeQuizzes']);
  }
}
