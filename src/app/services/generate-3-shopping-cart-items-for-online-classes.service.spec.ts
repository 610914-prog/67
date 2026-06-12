import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Generate3ShoppingCartItemsForOnlineClassesService } from './generate-3-shopping-cart-items-for-online-classes.service';

describe('Generate3ShoppingCartItemsForOnlineClassesService', () => {
  let service: Generate3ShoppingCartItemsForOnlineClassesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Generate3ShoppingCartItemsForOnlineClassesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
