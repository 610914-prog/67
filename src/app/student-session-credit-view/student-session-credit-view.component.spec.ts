import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { StudentSessionCreditViewComponent } from './student-session-credit-view.component';

describe('StudentSessionCreditViewComponent', () => {
  let component: StudentSessionCreditViewComponent;
  let fixture: ComponentFixture<StudentSessionCreditViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentSessionCreditViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentSessionCreditViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
