import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { QuizzesDataService } from './quizzes-data.service';

describe('QuizzesDataService', () => {
  let service: QuizzesDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(QuizzesDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
