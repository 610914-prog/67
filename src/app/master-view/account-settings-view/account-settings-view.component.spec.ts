import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective } from 'igniteui-angular';
import { AccountSettingsViewComponent } from './account-settings-view.component';

describe('AccountSettingsViewComponent', () => {
  let component: AccountSettingsViewComponent;
  let fixture: ComponentFixture<AccountSettingsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountSettingsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountSettingsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
