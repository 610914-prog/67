import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES } from 'igniteui-angular';
import { InviteByLinkViewComponent } from './invite-by-link-view.component';

describe('InviteByLinkViewComponent', () => {
  let component: InviteByLinkViewComponent;
  let fixture: ComponentFixture<InviteByLinkViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InviteByLinkViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InviteByLinkViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
