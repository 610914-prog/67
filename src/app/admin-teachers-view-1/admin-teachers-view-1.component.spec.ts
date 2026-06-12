import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { AdminTeachersView1Component } from './admin-teachers-view-1.component';

describe('AdminTeachersView1Component', () => {
  let component: AdminTeachersView1Component;
  let fixture: ComponentFixture<AdminTeachersView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTeachersView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminTeachersView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
