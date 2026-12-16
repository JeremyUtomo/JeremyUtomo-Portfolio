import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly profile = PROFILE;
}
