import { Component } from '@angular/core';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './about.component.html',
})
export class AboutComponent {}
