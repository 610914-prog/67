import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { StudentCoursesView1Component } from './student-courses-view-1.component';

describe('StudentCoursesView1Component', () => {
  let component: StudentCoursesView1Component;
  let fixture: ComponentFixture<StudentCoursesView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCoursesView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentCoursesView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
