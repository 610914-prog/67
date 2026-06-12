import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ActivityType } from '../models/activity-data/activity-type';
import { ActivityData } from '../static-data/activity-data';

@Injectable({
  providedIn: 'root'
})
export class ActivityDataService {
  public getActivity(): Observable<ActivityType[]> {
    return of(ActivityData['ActivityType']);
  }
}
