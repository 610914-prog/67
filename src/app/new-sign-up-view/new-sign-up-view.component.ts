import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxButtonDirective, IgxCheckboxComponent } from 'igniteui-angular';

@Component({
  selector: 'app-new-sign-up-view',
  imports: [IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective, FormsModule],
  templateUrl: './new-sign-up-view.component.html',
  styleUrls: ['./new-sign-up-view.component.scss']
})
export class NewSignUpViewComponent {
  public value?: string;
  public value1?: string;
  public value2?: string;
  public checked = false;
  public checked1 = false;
}
