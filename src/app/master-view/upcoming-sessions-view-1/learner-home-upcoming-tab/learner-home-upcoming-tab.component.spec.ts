import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES } from 'igniteui-angular';
import { LearnerHomeUpcomingTabComponent } from './learner-home-upcoming-tab.component';

describe('LearnerHomeUpcomingTabComponent', () => {
  let component: LearnerHomeUpcomingTabComponent;
  let fixture: ComponentFixture<LearnerHomeUpcomingTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeUpcomingTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeUpcomingTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
