import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-student-courses-view-1',
  imports: [IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './student-courses-view-1.component.html',
  styleUrls: ['./student-courses-view-1.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StudentCoursesView1Component {
  public studentInstructorFilterSelectedItem?: string;
  public studentCategoryListSelectedItem?: string;
  public ngModel = 4;
  public ngModel1 = 5;
}
