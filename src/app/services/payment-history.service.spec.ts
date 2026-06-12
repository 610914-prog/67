import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PaymentHistoryService } from './payment-history.service';

describe('PaymentHistoryService', () => {
  let service: PaymentHistoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(PaymentHistoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
