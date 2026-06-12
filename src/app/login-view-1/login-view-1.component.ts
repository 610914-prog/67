import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxCheckboxComponent } from 'igniteui-angular';

@Component({
  selector: 'app-login-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective, FormsModule],
  templateUrl: './login-view-1.component.html',
  styleUrls: ['./login-view-1.component.scss']
})
export class LoginView1Component {
  public value = 'daksh610914@gmail.com';
  public value1 = 'hello@12323';
  public checked = false;
}
