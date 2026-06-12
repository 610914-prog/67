import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CALENDAR_DIRECTIVES } from 'igniteui-angular';
import { CalendarView2Component } from './calendar-view-2.component';

describe('CalendarView2Component', () => {
  let component: CalendarView2Component;
  let fixture: ComponentFixture<CalendarView2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarView2Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CALENDAR_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarView2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
