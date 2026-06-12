import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveView1Component } from './drive-view-1.component';

describe('DriveView1Component', () => {
  let component: DriveView1Component;
  let fixture: ComponentFixture<DriveView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriveView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriveView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
