import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxSwitchComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { AdminSettingsViewComponent } from './admin-settings-view.component';

describe('AdminSettingsViewComponent', () => {
  let component: AdminSettingsViewComponent;
  let fixture: ComponentFixture<AdminSettingsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSettingsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxSwitchComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminSettingsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
