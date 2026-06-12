import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxIconButtonDirective, IgxBadgeComponent, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { LiveClassViewComponent } from './live-class-view.component';

describe('LiveClassViewComponent', () => {
  let component: LiveClassViewComponent;
  let fixture: ComponentFixture<LiveClassViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveClassViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxIconButtonDirective, IgxBadgeComponent, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveClassViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
