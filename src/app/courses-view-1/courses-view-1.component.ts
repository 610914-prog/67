import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-courses-view-1',
  imports: [IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './courses-view-1.component.html',
  styleUrls: ['./courses-view-1.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CoursesView1Component {
  public priceRangeListCoursesSelectedItem?: string;
  public ratingListCoursesSelectedItem?: string;
  public categoryListCoursesSelectedItem?: string;
  public instructorListCoursesSelectedItem?: string;
  public ngModel = 4;
  public ngModel1 = 5;
  public ngModel2 = 4;
  public ngModel3 = 3;
  public ngModel4 = 4;
  public ngModel5 = 5;
}
