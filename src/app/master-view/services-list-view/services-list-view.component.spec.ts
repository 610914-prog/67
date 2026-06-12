import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { ServicesListViewComponent } from './services-list-view.component';

describe('ServicesListViewComponent', () => {
  let component: ServicesListViewComponent;
  let fixture: ComponentFixture<ServicesListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesListViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
