import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateInvoiceView1Component } from './create-invoice-view-1.component';

describe('CreateInvoiceView1Component', () => {
  let component: CreateInvoiceView1Component;
  let fixture: ComponentFixture<CreateInvoiceView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateInvoiceView1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateInvoiceView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
