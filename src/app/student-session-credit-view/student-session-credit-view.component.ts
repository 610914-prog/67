import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { CreditsDataType } from '../models/student-credits/credits-data-type';
import { StudentCreditsService } from '../services/student-credits.service';

@Component({
  selector: 'app-student-session-credit-view',
  imports: [IGX_GRID_DIRECTIVES],
  templateUrl: './student-session-credit-view.component.html',
  styleUrls: ['./student-session-credit-view.component.scss']
})
export class StudentSessionCreditViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public studentCreditsCreditsData: CreditsDataType[] = [];

  constructor(
    public studentCreditsService: StudentCreditsService,
  ) {}


  ngOnInit() {
    this.studentCreditsService.getCreditsData().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.studentCreditsCreditsData = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
