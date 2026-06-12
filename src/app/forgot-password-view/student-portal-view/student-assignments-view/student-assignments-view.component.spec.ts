import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent } from 'igniteui-angular';
import { StudentAssignmentsViewComponent } from './student-assignments-view.component';

describe('StudentAssignmentsViewComponent', () => {
  let component: StudentAssignmentsViewComponent;
  let fixture: ComponentFixture<StudentAssignmentsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentAssignmentsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentAssignmentsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
