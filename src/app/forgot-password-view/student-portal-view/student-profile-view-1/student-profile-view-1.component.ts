import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-student-profile-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, FormsModule],
  templateUrl: './student-profile-view-1.component.html',
  styleUrls: ['./student-profile-view-1.component.scss']
})
export class StudentProfileView1Component {
  public value = 'Student Name';
  public value1 = 'student@example.com';
}
