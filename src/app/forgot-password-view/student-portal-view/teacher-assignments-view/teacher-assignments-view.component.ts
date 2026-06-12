import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-assignments-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './teacher-assignments-view.component.html',
  styleUrls: ['./teacher-assignments-view.component.scss']
})
export class TeacherAssignmentsViewComponent {
  public teacherAssignmentsListSelectedItem?: string;
  public value?: string;
}
