import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-profile-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, FormsModule],
  templateUrl: './teacher-profile-view.component.html',
  styleUrls: ['./teacher-profile-view.component.scss']
})
export class TeacherProfileViewComponent {
  public value = 'Teacher Name';
  public value1 = 'teacher@example.com';
}
