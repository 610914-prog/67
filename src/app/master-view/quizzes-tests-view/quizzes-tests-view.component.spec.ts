import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';
import { QuizzesTestsViewComponent } from './quizzes-tests-view.component';

describe('QuizzesTestsViewComponent', () => {
  let component: QuizzesTestsViewComponent;
  let fixture: ComponentFixture<QuizzesTestsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzesTestsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizzesTestsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
