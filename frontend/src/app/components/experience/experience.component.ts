import { Component } from '@angular/core';
import { EXPERIENCES } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCES;
}
