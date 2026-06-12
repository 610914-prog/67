import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastSessionsViewComponent } from './past-sessions-view.component';

describe('PastSessionsViewComponent', () => {
  let component: PastSessionsViewComponent;
  let fixture: ComponentFixture<PastSessionsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastSessionsViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastSessionsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
