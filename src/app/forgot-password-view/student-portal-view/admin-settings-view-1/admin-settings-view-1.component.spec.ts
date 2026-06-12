import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxSwitchComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { AdminSettingsView1Component } from './admin-settings-view-1.component';

describe('AdminSettingsView1Component', () => {
  let component: AdminSettingsView1Component;
  let fixture: ComponentFixture<AdminSettingsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSettingsView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxSwitchComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminSettingsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
