import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [],
  templateUrl: './stack.component.html',
})
export class StackComponent {
  readonly skillGroups = SKILL_GROUPS;
}
