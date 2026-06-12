import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_BUTTON_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';
import { LearnerHomeCalendarTabComponent } from './learner-home-calendar-tab.component';

describe('LearnerHomeCalendarTabComponent', () => {
  let component: LearnerHomeCalendarTabComponent;
  let fixture: ComponentFixture<LearnerHomeCalendarTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeCalendarTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_BUTTON_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_CALENDAR_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeCalendarTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
