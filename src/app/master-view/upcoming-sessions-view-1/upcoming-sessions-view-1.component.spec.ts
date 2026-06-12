import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingSessionsView1Component } from './upcoming-sessions-view-1.component';

describe('UpcomingSessionsView1Component', () => {
  let component: UpcomingSessionsView1Component;
  let fixture: ComponentFixture<UpcomingSessionsView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingSessionsView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingSessionsView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
