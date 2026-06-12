import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-teacher-home-view',
  imports: [IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './teacher-home-view.component.html',
  styleUrls: ['./teacher-home-view.component.scss']
})
export class TeacherHomeViewComponent {}
