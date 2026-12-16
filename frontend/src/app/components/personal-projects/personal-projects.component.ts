import { Component } from '@angular/core';
import { PERSONAL_PROJECTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-personal-projects',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './personal-projects.component.html',
})
export class PersonalProjectsComponent {
  readonly personalProjects = PERSONAL_PROJECTS;
}
