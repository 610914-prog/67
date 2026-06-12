import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxCheckboxComponent, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';

@Component({
  selector: 'app-new-login-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxCheckboxComponent, IgxSnackbarComponent, FormsModule],
  templateUrl: './new-login-view.component.html',
  styleUrls: ['./new-login-view.component.scss']
})
export class NewLoginViewComponent {
  public value?: string;
  public value1?: string;
  public checked = false;
}
