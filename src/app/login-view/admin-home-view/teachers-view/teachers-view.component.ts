import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { TeachersType } from '../../../models/teachers/teachers-type';
import { TeachersService } from '../../../services/teachers.service';

@Component({
  selector: 'app-teachers-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './teachers-view.component.html',
  styleUrls: ['./teachers-view.component.scss']
})
export class TeachersViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public teachersTeachers: TeachersType[] = [];

  constructor(
    public teachersService: TeachersService,
  ) {}


  ngOnInit() {
    this.teachersService.getTeachers().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.teachersTeachers = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
