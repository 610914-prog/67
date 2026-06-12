import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexLegend, ApexMarkers, ApexStroke, ApexTheme, ApexTitleSubtitle, ChartComponent } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { BoxOfficeRevenueType } from '../../models/financial/box-office-revenue-type';
import { EmployeesType } from '../../models/northwind/employees-type';
import { FinancialService } from '../../services/financial.service';
import { NorthwindService } from '../../services/northwind.service';

@Component({
  selector: 'app-accounting-dashboard-view',
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, ChartComponent, FormsModule],
  templateUrl: './accounting-dashboard-view.component.html',
  styleUrls: ['./accounting-dashboard-view.component.scss']
})
export class AccountingDashboardViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();

  private _box_Office_Revenue: BoxOfficeRevenueType[] = [];
  public get box_Office_Revenue(): BoxOfficeRevenueType[] {
    return this._box_Office_Revenue;
  }
  public set box_Office_Revenue(value: BoxOfficeRevenueType[]) {
    this._box_Office_Revenue = value;
    this.series = this.getSeries();
  }
  public series: ApexAxisChartSeries = this.getSeries();
  public chart: ApexChart = {
    type: 'line',
    background: 'theme:surface-500',
    zoom: {
      enabled: true
    },
    toolbar: {
      show: true
    },
    fontFamily: 'var(--ig-font-family)'
  };
  public stroke: ApexStroke = {
    curve: 'monotoneCubic'
  };
  public title: ApexTitleSubtitle = {
    text: 'Monthly Revenue'
  };
  public theme: ApexTheme = {
    mode: 'dark'
  };
  public legend: ApexLegend = {
    show: false
  };
  public markers: ApexMarkers = {
    size: 6
  };
  public dataLabels: ApexDataLabels = {
    enabled: false
  };
  public value?: string;
  public northwindEmployees: EmployeesType[] = [];

  constructor(
    public financialService: FinancialService,
    public northwindService: NorthwindService,
  ) {}


  ngOnInit() {
    this.financialService.getBoxOfficeRevenue().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.box_Office_Revenue = data
    );
    this.northwindService.getEmployees().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.northwindEmployees = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private getSeries(): ApexAxisChartSeries {
    return [
      {
        name: 'TotalWorldBoxOfficeRevenue',
        data: this.box_Office_Revenue,
        parsing: {
          x: 'Franchise',
          y: [
            'TotalWorldBoxOfficeRevenue'
          ]
        }
      },
      {
        name: 'HighestGrossingMovieInSeries',
        data: this.box_Office_Revenue,
        parsing: {
          x: 'Franchise',
          y: [
            'HighestGrossingMovieInSeries'
          ]
        }
      }
    ];
  }
}
