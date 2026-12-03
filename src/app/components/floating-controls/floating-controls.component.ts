import { Component, inject } from '@angular/core';
import { PortfolioEffectsService } from '../../services/portfolio-effects.service';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-floating-controls',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <!-- Floating Scroll-to-Top Button (Bottom Right) -->
    <button
      type="button"
      class="floating-scroll-up-btn magnetic-btn"
      id="floating-scroll-up"
      [class.visible]="state.showScrollUp()"
      aria-label="Scroll back to top"
      title="Scroll back to top"
      (click)="effects.scrollToTop()"
    >
      <svg class="scroll-up-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </button>

    <!-- Toast Notification -->
    <div id="toast" class="toast-message" [class.show]="state.toastVisible()" role="status" aria-live="polite">
      {{ state.toastMessage() }}
    </div>
  `,
})
export class FloatingControlsComponent {
  readonly state = inject(PortfolioStateService);
  readonly effects = inject(PortfolioEffectsService);
}
