import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ActivityTypeActivity } from '../models/activity/activity-type-activity';
import { Activity } from '../static-data/activity';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  public getActivity(): Observable<ActivityTypeActivity[]> {
    return of(Activity['ActivityTypeActivity']);
  }
}
