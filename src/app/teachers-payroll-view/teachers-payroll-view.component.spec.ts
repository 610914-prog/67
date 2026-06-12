import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { TeachersPayrollViewComponent } from './teachers-payroll-view.component';

describe('TeachersPayrollViewComponent', () => {
  let component: TeachersPayrollViewComponent;
  let fixture: ComponentFixture<TeachersPayrollViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeachersPayrollViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeachersPayrollViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
