import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { AdminTeachersViewComponent } from './admin-teachers-view.component';

describe('AdminTeachersViewComponent', () => {
  let component: AdminTeachersViewComponent;
  let fixture: ComponentFixture<AdminTeachersViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTeachersViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IGX_GRID_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminTeachersViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
