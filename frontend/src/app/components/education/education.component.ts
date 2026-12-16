import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './education.component.html',
})
export class EducationComponent {
  readonly education = EDUCATION;
}
