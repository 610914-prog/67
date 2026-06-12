import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IGX_NAVBAR_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-learner-home-summary-view',
  imports: [IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, RouterOutlet],
  templateUrl: './learner-home-summary-view.component.html',
  styleUrls: ['./learner-home-summary-view.component.scss']
})
export class LearnerHomeSummaryViewComponent {}
