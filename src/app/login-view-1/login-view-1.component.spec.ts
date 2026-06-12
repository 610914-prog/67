import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective } from 'igniteui-angular';
import { LoginView1Component } from './login-view-1.component';

describe('LoginView1Component', () => {
  let component: LoginView1Component;
  let fixture: ComponentFixture<LoginView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
