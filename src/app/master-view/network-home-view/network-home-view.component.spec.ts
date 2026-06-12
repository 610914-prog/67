import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';
import { NetworkHomeViewComponent } from './network-home-view.component';

describe('NetworkHomeViewComponent', () => {
  let component: NetworkHomeViewComponent;
  let fixture: ComponentFixture<NetworkHomeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NetworkHomeViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NetworkHomeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
