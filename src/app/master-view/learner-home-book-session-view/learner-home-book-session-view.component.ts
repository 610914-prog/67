import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IGX_NAVBAR_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-book-session-view',
  imports: [IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, RouterOutlet],
  templateUrl: './learner-home-book-session-view.component.html',
  styleUrls: ['./learner-home-book-session-view.component.scss']
})
export class LearnerHomeBookSessionViewComponent {}
