import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { Subject, takeUntil } from 'rxjs';
import { ActivitiesType } from '../../models/activity-data-source/activities-type';
import { BoxOfficeRevenueType } from '../../models/financial/box-office-revenue-type';
import { ActivityDataSourceService } from '../../services/activity-data-source.service';
import { FinancialService } from '../../services/financial.service';

@Component({
  selector: 'app-dashboard-page-content',
  imports: [IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCategoryChartModule, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './dashboard-page-content.component.html',
  styleUrls: ['./dashboard-page-content.component.scss']
})
export class DashboardPageContentComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public notificationsListSelectedItem?: string;
  public quickLinksListSelectedItem?: string;
  public financialBoxOfficeRevenue: BoxOfficeRevenueType[] = [];
  public activityDataSourceActivities: ActivitiesType[] = [];

  constructor(
    public financialService: FinancialService,
    public activityDataSourceService: ActivityDataSourceService,
  ) {}


  ngOnInit() {
    this.financialService.getBoxOfficeRevenue().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.financialBoxOfficeRevenue = data
    );
    this.activityDataSourceService.getActivities().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.activityDataSourceActivities = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
