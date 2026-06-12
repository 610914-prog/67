import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-courses-view',
  imports: [IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './courses-view.component.html',
  styleUrls: ['./courses-view.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CoursesViewComponent {
  public adminPriceRangeListCoursesSelectedItem?: string;
  public adminRatingListCoursesSelectedItem?: string;
  public adminCategoryListCoursesSelectedItem?: string;
  public adminInstructorListCoursesSelectedItem?: string;
  public ngModel = 4;
}
