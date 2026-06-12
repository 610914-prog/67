import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';
import { CalendarViewPageComponent } from './calendar-view-page.component';

describe('CalendarViewPageComponent', () => {
  let component: CalendarViewPageComponent;
  let fixture: ComponentFixture<CalendarViewPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarViewPageComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CALENDAR_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarViewPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
