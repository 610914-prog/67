import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { AdminStudentsView1Component } from './admin-students-view-1.component';

describe('AdminStudentsView1Component', () => {
  let component: AdminStudentsView1Component;
  let fixture: ComponentFixture<AdminStudentsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminStudentsView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminStudentsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
