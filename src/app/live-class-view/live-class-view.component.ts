import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-live-class-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxBadgeComponent, FormsModule],
  templateUrl: './live-class-view.component.html',
  styleUrls: ['./live-class-view.component.scss']
})
export class LiveClassViewComponent {
  public value?: string;
  public value1?: string;
}
