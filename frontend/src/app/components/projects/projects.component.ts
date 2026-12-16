import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  private expanded = new Set<string>(['01']);

  toggle(index: string): void {
    if (this.expanded.has(index)) {
      this.expanded.delete(index);
    } else {
      this.expanded.add(index);
    }
  }

  isExpanded(index: string): boolean {
    return this.expanded.has(index);
  }
}
