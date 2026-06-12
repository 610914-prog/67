import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxIconButtonDirective, IgxIconComponent, IGX_TABS_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { LiveSessionWhiteboardViewComponent } from './live-session-whiteboard-view.component';

describe('LiveSessionWhiteboardViewComponent', () => {
  let component: LiveSessionWhiteboardViewComponent;
  let fixture: ComponentFixture<LiveSessionWhiteboardViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveSessionWhiteboardViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxIconButtonDirective, IgxIconComponent, IGX_TABS_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveSessionWhiteboardViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
