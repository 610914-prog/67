import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxSnackbarComponent } from 'igniteui-angular';
import { NewLoginViewComponent } from './new-login-view.component';

describe('NewLoginViewComponent', () => {
  let component: NewLoginViewComponent;
  let fixture: ComponentFixture<NewLoginViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewLoginViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewLoginViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
