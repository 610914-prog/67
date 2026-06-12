import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { Subject, takeUntil } from 'rxjs';
import { ActivityType } from '../models/activity-data/activity-type';
import { CoursesType } from '../models/courses-data/courses-type';
import { QuizzesType } from '../models/quizzes-data/quizzes-type';
import { ActivityDataService } from '../services/activity-data.service';
import { CoursesDataService } from '../services/courses-data.service';
import { QuizzesDataService } from '../services/quizzes-data.service';

@Component({
  selector: 'app-dashboard-view-2',
  imports: [IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCategoryChartModule, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './dashboard-view-2.component.html',
  styleUrls: ['./dashboard-view-2.component.scss']
})
export class DashboardView2Component implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public notificationsListSelectedItem1?: string;
  public quickLinksListSelectedItem1?: string;
  public coursesDataCourses: CoursesType[] = [];
  public quizzesDataQuizzes: QuizzesType[] = [];
  public activityDataActivity: ActivityType[] = [];

  constructor(
    public coursesDataService: CoursesDataService,
    public quizzesDataService: QuizzesDataService,
    public activityDataService: ActivityDataService,
  ) {}


  ngOnInit() {
    this.coursesDataService.getCourses().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.coursesDataCourses = data
    );
    this.quizzesDataService.getQuizzes().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.quizzesDataQuizzes = data
    );
    this.activityDataService.getActivity().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.activityDataActivity = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
