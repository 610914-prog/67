import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';
import { AdminHomeView1Component } from './admin-home-view-1.component';

describe('AdminHomeView1Component', () => {
  let component: AdminHomeView1Component;
  let fixture: ComponentFixture<AdminHomeView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHomeView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminHomeView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
