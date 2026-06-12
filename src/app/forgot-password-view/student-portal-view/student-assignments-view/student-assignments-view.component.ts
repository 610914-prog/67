import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-student-assignments-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './student-assignments-view.component.html',
  styleUrls: ['./student-assignments-view.component.scss']
})
export class StudentAssignmentsViewComponent {
  public studentAssignmentsListSelectedItem?: string;
  public value?: string;
}
