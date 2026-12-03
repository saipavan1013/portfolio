import { Component } from '@angular/core';
import { EXPLORING_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-exploring',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-exploring" id="exploring">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>R&amp;D AND CONTINUOUS LEARNING</span>
          </div>
          <h2 class="section-heading">CURRENTLY EXPLORING</h2>
          <p class="section-description">
            Emerging tools, runtime updates, and architectural patterns I am actively researching and prototyping.
          </p>
        </div>

        <div class="exploring-cards-grid">
          @for (item of items; track item.title) {
            <div class="exploring-card interactive-card" data-reveal="fade-up" [attr.data-reveal-delay]="item.revealDelay">
              <div class="exp-icon-box">{{ item.icon }}</div>
              <h3 class="exploring-title">{{ item.title }}</h3>
              <p class="exploring-desc">{{ item.description }}</p>
              <span class="exploring-status-tag">{{ item.statusTag }}</span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExploringComponent {
  readonly items = EXPLORING_ITEMS;
}
