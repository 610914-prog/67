import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxIconButtonDirective, IgxIconComponent, IGX_TABS_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { LiveSessionWhiteboardView1Component } from './live-session-whiteboard-view-1.component';

describe('LiveSessionWhiteboardView1Component', () => {
  let component: LiveSessionWhiteboardView1Component;
  let fixture: ComponentFixture<LiveSessionWhiteboardView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveSessionWhiteboardView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxIconButtonDirective, IgxIconComponent, IGX_TABS_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveSessionWhiteboardView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
