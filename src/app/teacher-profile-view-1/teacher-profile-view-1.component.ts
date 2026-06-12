import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-profile-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, FormsModule],
  templateUrl: './teacher-profile-view-1.component.html',
  styleUrls: ['./teacher-profile-view-1.component.scss']
})
export class TeacherProfileView1Component {
  public value = 'Teacher Name';
  public value1 = 'teacher@example.com';
}
