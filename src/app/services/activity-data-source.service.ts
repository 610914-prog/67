import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ActivitiesType } from '../models/activity-data-source/activities-type';
import { ActivityDataSource } from '../static-data/activity-data-source';

@Injectable({
  providedIn: 'root'
})
export class ActivityDataSourceService {
  public getActivities(): Observable<ActivitiesType[]> {
    return of(ActivityDataSource['ActivitiesType']);
  }
}
