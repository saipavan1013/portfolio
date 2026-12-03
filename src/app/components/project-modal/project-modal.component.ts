import { Component, inject } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <div
      class="modal-backdrop"
      id="project-modal"
      [class.open]="!!state.activeProject()"
      [attr.aria-hidden]="!state.activeProject()"
      (click)="onBackdropClick($event)"
    >
      <div class="modal-dialog project-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
        <button type="button" class="modal-close" (click)="state.closeProjectModal()" aria-label="Close project modal">&times;</button>
        <div class="modal-body" id="modal-body-content">
          @if (state.activeProject(); as data) {
            <div class="modal-deepdive-header">
              <span class="modal-cat-tag">{{ data.category }}</span>
              <h2 id="modal-project-title" class="modal-project-title">{{ data.title }}</h2>
              <p style="font-size: 0.95rem; color: var(--text-muted); margin-top: 6px; line-height: 1.5;">{{ data.subtitle }}</p>
            </div>

            <div class="modal-section">
              <h4 class="modal-section-title">PROJECT OVERVIEW</h4>
              <p style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.65;">{{ data.overview }}</p>
            </div>

            <div class="modal-grid-2col">
              <div class="modal-box">
                <h5 class="modal-box-title">PROBLEM STATEMENT</h5>
                <p class="modal-box-text">{{ data.problemStatement }}</p>
              </div>
              <div class="modal-box">
                <h5 class="modal-box-title">ENGINEERING SOLUTION</h5>
                <p class="modal-box-text">{{ data.solution }}</p>
              </div>
            </div>

            <div class="modal-section">
              <h4 class="modal-section-title">KEY ARCHITECTURAL DECISIONS &amp; PATTERNS</h4>
              <ul class="modal-bullet-list" style="list-style-type: square; color: var(--accent-orange);">
                @for (pt of data.architectureOverview; track pt.label) {
                  <li style="margin-bottom: 8px; line-height: 1.55;">
                    <strong>{{ pt.label }}</strong> {{ pt.description }}
                  </li>
                }
              </ul>
            </div>

            <div class="modal-section">
              <h4 class="modal-section-title">CORE HIGHLIGHTS &amp; CAPABILITIES</h4>
              <ul class="modal-bullet-list" style="list-style-type: disc; color: var(--accent-orange);">
                @for (ft of data.keyFeatures; track ft) {
                  <li style="margin-bottom: 6px; line-height: 1.5;">{{ ft }}</li>
                }
              </ul>
            </div>

            <div class="modal-section">
              <h4 class="modal-section-title">CHALLENGES &amp; IMPLEMENTATION DETAILS</h4>
              <div class="modal-challenge-box">
                <strong>Implementation Note: </strong>{{ data.challengesAndImplementation }}
              </div>
            </div>

            <div class="modal-section">
              <h4 class="modal-section-title">TECHNOLOGY STACK</h4>
              <div style="display: flex; flex-wrap: wrap;">
                @for (tag of data.techStack; track tag) {
                  <span class="tech-badge" style="margin-right: 6px; margin-bottom: 6px; display: inline-block;">{{ tag }}</span>
                }
              </div>
            </div>

            <div class="modal-actions-bar">
              <a [href]="data.githubUrl" target="_blank" rel="noopener noreferrer" class="btn-card-primary magnetic-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                <span>VIEW REPOSITORY</span>
              </a>
              <a [href]="data.demoUrl" target="_blank" rel="noopener noreferrer" class="btn-card-secondary magnetic-btn">
                <span>LIVE DEMO / SWAGGER</span>
                <span class="arrow">&nearr;</span>
              </a>
              <button type="button" class="btn-card-ghost" (click)="state.closeProjectModal()">CLOSE</button>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ProjectModalComponent {
  readonly state = inject(PortfolioStateService);

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.state.closeProjectModal();
    }
  }
}
