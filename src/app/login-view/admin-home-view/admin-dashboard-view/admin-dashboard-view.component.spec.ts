import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective } from 'igniteui-angular';
import { AdminDashboardViewComponent } from './admin-dashboard-view.component';

describe('AdminDashboardViewComponent', () => {
  let component: AdminDashboardViewComponent;
  let fixture: ComponentFixture<AdminDashboardViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDashboardViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminDashboardViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
