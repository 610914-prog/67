import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES } from 'igniteui-angular';
import { LearnerHomeDriveTabComponent } from './learner-home-drive-tab.component';

describe('LearnerHomeDriveTabComponent', () => {
  let component: LearnerHomeDriveTabComponent;
  let fixture: ComponentFixture<LearnerHomeDriveTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeDriveTabComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVIGATION_DRAWER_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeDriveTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
