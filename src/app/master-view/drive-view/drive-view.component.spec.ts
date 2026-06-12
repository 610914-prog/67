import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective } from 'igniteui-angular';
import { DriveViewComponent } from './drive-view.component';

describe('DriveViewComponent', () => {
  let component: DriveViewComponent;
  let fixture: ComponentFixture<DriveViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriveViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriveViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
