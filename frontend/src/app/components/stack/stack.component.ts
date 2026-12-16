import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './stack.component.html',
})
export class StackComponent {
  readonly skillGroups = SKILL_GROUPS;
}
