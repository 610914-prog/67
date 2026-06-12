import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_LIST_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { LiveClassServerMonitorViewComponent } from './live-class-server-monitor-view.component';

describe('LiveClassServerMonitorViewComponent', () => {
  let component: LiveClassServerMonitorViewComponent;
  let fixture: ComponentFixture<LiveClassServerMonitorViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveClassServerMonitorViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_LIST_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveClassServerMonitorViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
