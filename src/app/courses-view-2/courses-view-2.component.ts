import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-courses-view-2',
  imports: [IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './courses-view-2.component.html',
  styleUrls: ['./courses-view-2.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CoursesView2Component {
  public priceRangeListCoursesSelectedItem1?: string;
  public ratingListCoursesSelectedItem1?: string;
  public categoryListCoursesSelectedItem1?: string;
  public instructorListCoursesSelectedItem1?: string;
  public ngModel = 4.5;
  public ngModel1 = 4.8;
  public ngModel2 = 4.2;
  public ngModel3 = 3.9;
  public ngModel4 = 4.7;
  public ngModel5 = 4.9;
}
