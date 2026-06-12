import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxSnackbarComponent, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_TABS_DIRECTIVES } from 'igniteui-angular';
import { CommunicationViewComponent } from './communication-view.component';

describe('CommunicationViewComponent', () => {
  let component: CommunicationViewComponent;
  let fixture: ComponentFixture<CommunicationViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunicationViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxSnackbarComponent, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_TABS_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunicationViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
