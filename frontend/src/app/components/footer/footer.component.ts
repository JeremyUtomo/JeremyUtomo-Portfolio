import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { DraftDirective } from '../../directives/draft.directive';
import { DraftingEngineService } from '../../services/drafting-engine.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [DraftDirective],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly profile = PROFILE;

  constructor(readonly engine: DraftingEngineService) {}

  replay(): void {
    this.engine.replayAll();
  }
}
