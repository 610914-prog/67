import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendarView1Component } from './calendar-view-1.component';

describe('CalendarView1Component', () => {
  let component: CalendarView1Component;
  let fixture: ComponentFixture<CalendarView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
