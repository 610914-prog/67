import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { SetupOnlinePaymentsViewComponent } from './setup-online-payments-view.component';

describe('SetupOnlinePaymentsViewComponent', () => {
  let component: SetupOnlinePaymentsViewComponent;
  let fixture: ComponentFixture<SetupOnlinePaymentsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetupOnlinePaymentsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetupOnlinePaymentsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
