import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';
import { CalendarView3Component } from './calendar-view-3.component';

describe('CalendarView3Component', () => {
  let component: CalendarView3Component;
  let fixture: ComponentFixture<CalendarView3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarView3Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CALENDAR_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarView3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
