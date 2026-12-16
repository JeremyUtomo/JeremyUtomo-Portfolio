import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { DraftingEngineService, DraftType } from '../services/drafting-engine.service';

@Directive({
  selector: '[appDraft]',
  standalone: true,
})
export class DraftDirective implements OnInit, OnDestroy {
  @Input('appDraft') draftType: DraftType | '' = 'block';
  @Input() draftOrder = 0;

  constructor(
    private el: ElementRef<HTMLElement>,
    private engine: DraftingEngineService
  ) {}

  ngOnInit(): void {
    const resolved: DraftType = this.draftType || 'block';
    this.engine.register(this.el.nativeElement, resolved, this.draftOrder);
  }

  ngOnDestroy(): void {
    this.engine.unregister(this.el.nativeElement);
  }
}
