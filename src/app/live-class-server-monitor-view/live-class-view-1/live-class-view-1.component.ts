import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-live-class-view-1',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './live-class-view-1.component.html',
  styleUrls: ['./live-class-view-1.component.scss']
})
export class LiveClassView1Component {
  public value?: string;
}
