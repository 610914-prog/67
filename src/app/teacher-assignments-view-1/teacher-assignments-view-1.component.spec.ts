import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent } from 'igniteui-angular';
import { TeacherAssignmentsView1Component } from './teacher-assignments-view-1.component';

describe('TeacherAssignmentsView1Component', () => {
  let component: TeacherAssignmentsView1Component;
  let fixture: ComponentFixture<TeacherAssignmentsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherAssignmentsView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherAssignmentsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
