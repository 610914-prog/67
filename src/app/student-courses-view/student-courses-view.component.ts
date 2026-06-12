import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-student-courses-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './student-courses-view.component.html',
  styleUrls: ['./student-courses-view.component.scss']
})
export class StudentCoursesViewComponent {
  public value?: string;
}
