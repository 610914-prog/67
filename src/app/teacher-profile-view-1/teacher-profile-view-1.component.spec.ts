import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';
import { TeacherProfileView1Component } from './teacher-profile-view-1.component';

describe('TeacherProfileView1Component', () => {
  let component: TeacherProfileView1Component;
  let fixture: ComponentFixture<TeacherProfileView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherProfileView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherProfileView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
