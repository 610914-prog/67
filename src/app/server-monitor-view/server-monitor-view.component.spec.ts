import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { ServerMonitorViewComponent } from './server-monitor-view.component';

describe('ServerMonitorViewComponent', () => {
  let component: ServerMonitorViewComponent;
  let fixture: ComponentFixture<ServerMonitorViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerMonitorViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServerMonitorViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
