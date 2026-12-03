import { Component, inject } from '@angular/core';
import { FOOTER_EXPLORE_LINKS } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <footer class="portix-footer" id="footer">
      <div class="container footer-container">

        <!-- Top Row: Main Brand, Navigation & Action Grid -->
        <div class="footer-main-grid">

          <!-- Column 1: Brand, Tagline, Availability & Socials -->
          <div class="footer-brand-col">
            <a href="#hero" class="brand-logo" aria-label="Pavan Portfolio">
              <span class="logo-text">PAVAN</span>
              <span class="logo-dot"></span>
            </a>

            <p class="footer-tagline">
              Associate / Mid-level <strong>.NET Backend Engineer</strong> crafting high-throughput ASP.NET Core 8 Web APIs, resilient microservices, and scalable cloud architectures.
            </p>

            <!-- Live Availability Status Pill -->
            <div class="footer-status-pill">
              <span class="status-pulse-dot" aria-hidden="true"></span>
              <span class="status-text">Available for Full-Time Roles &amp; High-Impact Projects</span>
            </div>

            <!-- Social Connectivity Links -->
            <div class="footer-social-row">
              <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" class="footer-social-link magnetic-btn" title="GitHub Profile" aria-label="GitHub">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </a>
              <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" class="footer-social-link magnetic-btn" title="LinkedIn Profile" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
              <a href="mailto:saipavan7536@gmail.com" class="footer-social-link magnetic-btn" title="Send Email" aria-label="Email">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <span>Email</span>
              </a>
            </div>
          </div>

          <!-- Column 2: In-Page Navigation -->
          <div class="footer-nav-col">
            <h4 class="footer-col-title">
              <span class="orange-square">■</span>
              <span>EXPLORE</span>
            </h4>
            <ul class="footer-nav-list">
              @for (link of exploreLinks; track link.href) {
                <li><a [href]="link.href" class="footer-nav-item"><span>{{ link.label }}</span> <span class="nav-arrow">&rarr;</span></a></li>
              }
            </ul>
          </div>

          <!-- Column 3: Quick Action Card & Back-to-Top -->
          <div class="footer-action-col">
            <div class="footer-cta-card interactive-card">
              <h4 class="footer-cta-heading">LET'S BUILD RESILIENT SYSTEMS</h4>
              <p class="footer-cta-desc">
                Looking for a dependable .NET engineer who writes clean, testable code and thinks in microservices?
              </p>
              <div class="footer-cta-buttons">
                <a href="#contact" class="btn-card-primary magnetic-btn">
                  <span>LET'S TALK</span>
                  <span class="arrow">&rarr;</span>
                </a>
                <button type="button" (click)="state.openResumeModal()" class="btn-card-ghost magnetic-btn">
                  <span>VIEW RESUME &nearr;</span>
                </button>
              </div>
            </div>

            <!-- Elevated Back-to-Top Button -->
            <a href="#hero" class="footer-back-to-top magnetic-btn" aria-label="Back to Top of Page">
              <div class="btt-icon-circle">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 19V5M5 12l7-7 7 7"/>
                </svg>
              </div>
              <span>BACK TO TOP</span>
            </a>
          </div>

        </div>

        <!-- Hairline Gradient Divider -->
        <div class="footer-divider" aria-hidden="true"></div>

        <!-- Bottom Colophon / Metadata Bar -->
        <div class="footer-bottom-bar">
          <div class="footer-bottom-left">
            <span class="footer-copyright">&copy; <span id="current-year">{{ currentYear }}</span> <strong>Sai Pavan</strong>. All rights reserved.</span>
          </div>

          <div class="footer-bottom-center">
            <span class="footer-architecture-badge">
              <span class="badge-dot"></span>
              ASP.NET Core 8 &bull; Clean Architecture Mindset
            </span>
          </div>

          <div class="footer-bottom-right">
            <span class="footer-standards-text">Obsidian &amp; Terracotta Theme &bull; Zero Frameworks</span>
          </div>
        </div>

      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly state = inject(PortfolioStateService);
  readonly exploreLinks = FOOTER_EXPLORE_LINKS;
  readonly currentYear = new Date().getFullYear();
}
