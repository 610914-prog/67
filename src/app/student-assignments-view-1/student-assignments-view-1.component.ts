import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-student-assignments-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './student-assignments-view-1.component.html',
  styleUrls: ['./student-assignments-view-1.component.scss']
})
export class StudentAssignmentsView1Component {
  public studentAssignmentsListSelectedItem1?: string;
  public value?: string;
}
