import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-student-profile-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, FormsModule],
  templateUrl: './student-profile-view.component.html',
  styleUrls: ['./student-profile-view.component.scss']
})
export class StudentProfileViewComponent {
  public value = 'Student Name';
  public value1 = 'student@example.com';
}
