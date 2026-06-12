import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES } from 'igniteui-angular';
import { CreditsSummaryViewComponent } from './credits-summary-view.component';

describe('CreditsSummaryViewComponent', () => {
  let component: CreditsSummaryViewComponent;
  let fixture: ComponentFixture<CreditsSummaryViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreditsSummaryViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditsSummaryViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
