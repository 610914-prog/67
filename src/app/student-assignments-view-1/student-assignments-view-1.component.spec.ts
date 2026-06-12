import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent } from 'igniteui-angular';
import { StudentAssignmentsView1Component } from './student-assignments-view-1.component';

describe('StudentAssignmentsView1Component', () => {
  let component: StudentAssignmentsView1Component;
  let fixture: ComponentFixture<StudentAssignmentsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentAssignmentsView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentAssignmentsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
