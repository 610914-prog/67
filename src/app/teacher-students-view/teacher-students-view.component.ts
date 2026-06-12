import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-students-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './teacher-students-view.component.html',
  styleUrls: ['./teacher-students-view.component.scss']
})
export class TeacherStudentsViewComponent {
  public teacherStudentsListSelectedItem?: string;
  public value?: string;
}
