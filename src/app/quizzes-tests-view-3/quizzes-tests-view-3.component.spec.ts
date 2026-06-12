import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent } from 'igniteui-angular';
import { QuizzesTestsView3Component } from './quizzes-tests-view-3.component';

describe('QuizzesTestsView3Component', () => {
  let component: QuizzesTestsView3Component;
  let fixture: ComponentFixture<QuizzesTestsView3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzesTestsView3Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizzesTestsView3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
