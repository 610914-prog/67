import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective } from 'igniteui-angular';
import { SessionDetailsViewComponent } from './session-details-view.component';

describe('SessionDetailsViewComponent', () => {
  let component: SessionDetailsViewComponent;
  let fixture: ComponentFixture<SessionDetailsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionDetailsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SessionDetailsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
