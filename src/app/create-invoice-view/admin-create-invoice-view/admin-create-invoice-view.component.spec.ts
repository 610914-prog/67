import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCreateInvoiceViewComponent } from './admin-create-invoice-view.component';

describe('AdminCreateInvoiceViewComponent', () => {
  let component: AdminCreateInvoiceViewComponent;
  let fixture: ComponentFixture<AdminCreateInvoiceViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCreateInvoiceViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCreateInvoiceViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
