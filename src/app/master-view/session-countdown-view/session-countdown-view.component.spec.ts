import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SessionCountdownViewComponent } from './session-countdown-view.component';

describe('SessionCountdownViewComponent', () => {
  let component: SessionCountdownViewComponent;
  let fixture: ComponentFixture<SessionCountdownViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionCountdownViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SessionCountdownViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
