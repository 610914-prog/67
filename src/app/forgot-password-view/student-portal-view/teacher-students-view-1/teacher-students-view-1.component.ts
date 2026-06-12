import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-students-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxIconComponent, IgxAvatarComponent, FormsModule],
  templateUrl: './teacher-students-view-1.component.html',
  styleUrls: ['./teacher-students-view-1.component.scss']
})
export class TeacherStudentsView1Component {
  public teacherStudentsListSelectedItem1?: string;
  public value?: string;
}
