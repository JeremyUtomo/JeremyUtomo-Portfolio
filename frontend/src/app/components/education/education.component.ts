import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.component.html',
})
export class EducationComponent {
  readonly education = EDUCATION;
}
