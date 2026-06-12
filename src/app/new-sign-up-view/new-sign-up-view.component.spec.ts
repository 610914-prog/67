import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective } from 'igniteui-angular';
import { NewSignUpViewComponent } from './new-sign-up-view.component';

describe('NewSignUpViewComponent', () => {
  let component: NewSignUpViewComponent;
  let fixture: ComponentFixture<NewSignUpViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewSignUpViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewSignUpViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
