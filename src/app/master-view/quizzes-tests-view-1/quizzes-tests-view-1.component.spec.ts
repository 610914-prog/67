import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizzesTestsView1Component } from './quizzes-tests-view-1.component';

describe('QuizzesTestsView1Component', () => {
  let component: QuizzesTestsView1Component;
  let fixture: ComponentFixture<QuizzesTestsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzesTestsView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizzesTestsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
