import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent } from 'igniteui-angular';
import { QuizzesTestsView2Component } from './quizzes-tests-view-2.component';

describe('QuizzesTestsView2Component', () => {
  let component: QuizzesTestsView2Component;
  let fixture: ComponentFixture<QuizzesTestsView2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzesTestsView2Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizzesTestsView2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
