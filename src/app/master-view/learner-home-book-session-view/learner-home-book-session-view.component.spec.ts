import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { IGX_NAVBAR_DIRECTIVES, IgxIconComponent, IgxButtonDirective, IgxIconButtonDirective } from 'igniteui-angular';
import { LearnerHomeBookSessionViewComponent } from './learner-home-book-session-view.component';

describe('LearnerHomeBookSessionViewComponent', () => {
  let component: LearnerHomeBookSessionViewComponent;
  let fixture: ComponentFixture<LearnerHomeBookSessionViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerHomeBookSessionViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IGX_NAVBAR_DIRECTIVES, IgxIconComponent, IgxButtonDirective, IgxIconButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerHomeBookSessionViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
