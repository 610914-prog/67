import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { Subject, takeUntil } from 'rxjs';
import { ActivityTypeActivity } from '../../../models/activity/activity-type-activity';
import { CoursesTypeCourses } from '../../../models/courses/courses-type-courses';
import { QuizzesTypeQuizzes } from '../../../models/quizzes/quizzes-type-quizzes';
import { ActivityService } from '../../../services/activity.service';
import { CoursesService } from '../../../services/courses.service';
import { QuizzesService } from '../../../services/quizzes.service';

@Component({
  selector: 'app-dashboard-view',
  imports: [IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCategoryChartModule, IgxIconButtonDirective, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './dashboard-view.component.html',
  styleUrls: ['./dashboard-view.component.scss']
})
export class DashboardViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public adminNotificationsListSelectedItem?: string;
  public adminQuickLinksListSelectedItem?: string;
  public coursesCourses: CoursesTypeCourses[] = [];
  public quizzesQuizzes: QuizzesTypeQuizzes[] = [];
  public activityActivity: ActivityTypeActivity[] = [];

  constructor(
    public coursesService: CoursesService,
    public quizzesService: QuizzesService,
    public activityService: ActivityService,
  ) {}


  ngOnInit() {
    this.coursesService.getCourses().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.coursesCourses = data
    );
    this.quizzesService.getQuizzes().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.quizzesQuizzes = data
    );
    this.activityService.getActivity().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.activityActivity = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
