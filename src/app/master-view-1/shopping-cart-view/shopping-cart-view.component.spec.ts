import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxAvatarComponent } from 'igniteui-angular';
import { ShoppingCartViewComponent } from './shopping-cart-view.component';

describe('ShoppingCartViewComponent', () => {
  let component: ShoppingCartViewComponent;
  let fixture: ComponentFixture<ShoppingCartViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingCartViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxAvatarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingCartViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
