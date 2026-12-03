import { Component } from '@angular/core';
import { ABOUT_FOCUS_TAGS, DEVELOPER_SNAPSHOT } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-about" id="about">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 class="section-heading">ABOUT ME</h2>
        </div>

        <div class="about-grid">

          <!-- Narrative & Approach -->
          <div class="about-card interactive-card" data-reveal="fade-right">
            <h3 class="about-heading">Engineering Clean, Resilient Backend Systems</h3>
            <p class="about-p">
              I am a results-oriented <strong>.NET Software Engineer</strong> with over 1.5 years of industry experience architecting reliable backend services, microservices, and high-performance relational databases.
            </p>
            <p class="about-p">
              My engineering discipline revolves around <strong>modern C#</strong>, <strong>ASP.NET Core</strong>, and database optimization with <strong>Entity Framework Core</strong> and <strong>SQL Server / PostgreSQL</strong>. I prioritize writing decoupled, maintainable code backed by comprehensive unit and integration test suites.
            </p>

            <!-- Personal Approach Callout -->
            <div class="quote-callout">
              <span class="orange-square">■</span>
              <span>&ldquo;Clean Architecture is not just theory—it’s how you write systems that stay maintainable as scale and team velocity accelerate.&rdquo;</span>
            </div>

            <!-- Engineering Focus Tags -->
            <div class="about-focus-tags">
              @for (tag of focusTags; track tag) {
                <span class="focus-chip">{{ tag }}</span>
              }
            </div>
          </div>

          <!-- Developer Snapshot Card -->
          <div class="about-snapshot-card interactive-card" data-reveal="fade-left">
            <h3 class="about-heading">Developer Snapshot</h3>

            <div class="snapshot-details">
              @for (row of snapshotRows; track row.label) {
                <div class="snapshot-row">
                  <span class="snap-label">{{ row.label }}</span>
                  <span class="snap-val" [class.highlight]="row.highlight">{{ row.value }}</span>
                </div>
              }
            </div>

            <div class="snapshot-cta">
              <a href="#contact" class="btn-primary magnetic-btn" style="width: 100%; justify-content: center;">
                <span>START A CONVERSATION</span>
                <span class="arrow">&rarr;</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly focusTags = ABOUT_FOCUS_TAGS;
  readonly snapshotRows = DEVELOPER_SNAPSHOT;
}
