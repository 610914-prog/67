import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCoursesViewComponent } from './my-courses-view.component';

describe('MyCoursesViewComponent', () => {
  let component: MyCoursesViewComponent;
  let fixture: ComponentFixture<MyCoursesViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCoursesViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCoursesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
