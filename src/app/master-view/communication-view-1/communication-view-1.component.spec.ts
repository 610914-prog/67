import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunicationView1Component } from './communication-view-1.component';

describe('CommunicationView1Component', () => {
  let component: CommunicationView1Component;
  let fixture: ComponentFixture<CommunicationView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunicationView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunicationView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
