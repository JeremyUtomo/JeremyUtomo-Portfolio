import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './education.component.html',
})
export class EducationComponent {
  readonly education = EDUCATION;
}
