import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-assignments-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './teacher-assignments-view-1.component.html',
  styleUrls: ['./teacher-assignments-view-1.component.scss']
})
export class TeacherAssignmentsView1Component {
  public teacherAssignmentsListSelectedItem1?: string;
  public value?: string;
}
