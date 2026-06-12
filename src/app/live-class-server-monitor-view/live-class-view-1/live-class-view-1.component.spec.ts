import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective, IGX_INPUT_GROUP_DIRECTIVES } from 'igniteui-angular';
import { LiveClassView1Component } from './live-class-view-1.component';

describe('LiveClassView1Component', () => {
  let component: LiveClassView1Component;
  let fixture: ComponentFixture<LiveClassView1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveClassView1Component, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IgxIconComponent, IgxIconButtonDirective, IGX_INPUT_GROUP_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveClassView1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
