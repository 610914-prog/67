import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';
import { StudentProfileView1Component } from './student-profile-view-1.component';

describe('StudentProfileView1Component', () => {
  let component: StudentProfileView1Component;
  let fixture: ComponentFixture<StudentProfileView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentProfileView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentProfileView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
