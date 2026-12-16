import { Component } from '@angular/core';
import { DraftingEngineService } from '../../services/drafting-engine.service';

@Component({
  selector: 'app-drafting-overlay',
  standalone: true,
  imports: [],
  templateUrl: './drafting-overlay.component.html',
})
export class DraftingOverlayComponent {
  readonly ticksX = Array.from({ length: 28 }, (_, i) => i * 80);
  readonly ticksY = Array.from({ length: 18 }, (_, i) => i * 80);

  constructor(readonly engine: DraftingEngineService) {}
}
