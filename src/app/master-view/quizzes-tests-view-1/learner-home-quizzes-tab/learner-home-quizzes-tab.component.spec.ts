import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES } from 'igniteui-angular';
import { LearnerHomeQuizzesTabComponent } from './learner-home-quizzes-tab.component';

describe('LearnerHomeQuizzesTabComponent', () => {
  let component: LearnerHomeQuizzesTabComponent;
  let fixture: ComponentFixture<LearnerHomeQuizzesTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeQuizzesTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeQuizzesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
