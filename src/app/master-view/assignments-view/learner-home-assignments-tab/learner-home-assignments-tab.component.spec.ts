import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_TABS_DIRECTIVES } from 'igniteui-angular';
import { LearnerHomeAssignmentsTabComponent } from './learner-home-assignments-tab.component';

describe('LearnerHomeAssignmentsTabComponent', () => {
  let component: LearnerHomeAssignmentsTabComponent;
  let fixture: ComponentFixture<LearnerHomeAssignmentsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeAssignmentsTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_TABS_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeAssignmentsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
