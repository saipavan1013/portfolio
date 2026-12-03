import { Component } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-skills" id="skills">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>CAPABILITIES &amp; EXPERTISE</span>
          </div>
          <h2 class="section-heading">TECHNICAL SKILLS</h2>
          <p class="section-description">
            Production-tested engineering competencies across backend architecture, cloud infrastructure, relational databases, and enterprise testing standards.
          </p>
        </div>

        <div class="skills-catalog-grid">
          @for (cat of categories; track cat.title) {
            <div class="skill-category-card interactive-card" data-reveal="fade-up" [attr.data-reveal-delay]="cat.revealDelay">
              <div class="category-header">
                <span class="cat-icon">{{ cat.icon }}</span>
                <h3 class="cat-title">{{ cat.title }}</h3>
              </div>
              <div class="skills-pill-group">
                @for (pill of cat.pills; track pill.name) {
                  <span class="skill-pill" [class.active]="pill.active"><span class="dot"></span>{{ pill.name }}</span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
}
