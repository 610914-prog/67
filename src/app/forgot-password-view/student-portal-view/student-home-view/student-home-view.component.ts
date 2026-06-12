import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-student-home-view',
  imports: [IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './student-home-view.component.html',
  styleUrls: ['./student-home-view.component.scss']
})
export class StudentHomeViewComponent {}
