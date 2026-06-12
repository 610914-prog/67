import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective, IGX_GRID_DIRECTIVES, IGX_DATE_PICKER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective } from 'igniteui-angular';
import { LearnerHomeSummaryTabComponent } from './learner-home-summary-tab.component';

describe('LearnerHomeSummaryTabComponent', () => {
  let component: LearnerHomeSummaryTabComponent;
  let fixture: ComponentFixture<LearnerHomeSummaryTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeSummaryTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective, IGX_GRID_DIRECTIVES, IGX_DATE_PICKER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeSummaryTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
