import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import Typed from 'typed.js';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [],
  templateUrl: './terminal.component.html',
  styles: [
    `
      .terminal-body {
        min-height: 220px;
      }
      .typed-cursor {
        color: #4ade80;
        font-weight: 100;
      }
    `,
  ],
})
export class TerminalComponent implements AfterViewInit, OnDestroy {
  @ViewChild('typedTarget') typedTarget!: ElementRef;

  private typed!: Typed;

  ngAfterViewInit(): void {
    this.typed = new Typed(this.typedTarget.nativeElement, {
      strings: [
        `<span class="text-secondary-fixed-dim">$</span> git push origin main<br><span class="text-on-surface-variant text-sm">Enumerating objects: done.</span><br><br><span class="text-secondary-fixed-dim">$</span> initiating CI/CD pipeline (YAML)...<br><span class="text-on-surface-variant text-sm">Parsing workflow file... done.</span><br><br><span class="text-secondary-fixed-dim">$</span> running automated unit tests...<br><span class="text-green-400 font-semibold">[PASS] All 42 tests passed.</span><br><br><span class="text-secondary-fixed-dim">$</span> building & packaging application...<br><span class="text-on-surface-variant text-sm">Build succeeded. Artifact created.</span><br><br><span class="text-secondary-fixed-dim">$</span> deploying release...<br><span class="text-green-400 font-semibold">✔ deployment successful. Hello, World!</span>`,
      ],
      typeSpeed: 40,
      backSpeed: 0,
      backDelay: 4000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: '█',
      contentType: 'html',
    });
  }

  ngOnDestroy(): void {
    this.typed?.destroy();
  }
}
