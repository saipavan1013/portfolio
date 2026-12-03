import { Component, inject } from '@angular/core';
import { HERO_METRICS } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="hero-section" id="hero">
      <div class="container hero-container">

        <!-- Left Side: Role Tag & Bold Multiline Statement -->
        <div class="hero-left" data-reveal="fade-up">

          <!-- Role Tag with Status Indicator -->
          <div class="hero-role-tag" data-reveal="fade-up" data-reveal-delay="1">
            <span class="orange-square">■</span>
            <span class="role-text">.NET SOFTWARE ENGINEER</span>
            <span class="role-badge-status">
              <span class="status-pulse-dot"></span>
              <span>Available for Hire</span>
            </span>
          </div>

          <!-- Main Hero Headline -->
          <h1 class="hero-headline" data-reveal="fade-up" data-reveal-delay="2">
            <span class="line-solid">Hi, I'm</span>
            <span class="line-gradient">Sai Pavan</span>
          </h1>

          <p class="hero-subtext" data-reveal="fade-up" data-reveal-delay="3">
            Associate / Mid-level <strong>.NET Backend Developer</strong> with 1.5+ years of production experience architecting scalable <strong>ASP.NET Core 8 Web APIs</strong>, event-driven microservices, <strong>EF Core</strong> databases, and cloud-native deployments on <strong>Microsoft Azure</strong>.
          </p>

          <!-- Primary CTA & Social Group -->
          <div class="hero-actions-container" data-reveal="fade-up" data-reveal-delay="4">
            <div class="hero-cta-group">
              <a href="#works" class="btn-primary magnetic-btn">
                <span>EXPLORE WORKS</span>
                <span class="arrow">&nearr;</span>
              </a>
              <button type="button" (click)="state.openResumeModal()" class="btn-secondary magnetic-btn">
                <span>VIEW RESUME</span>
              </button>
            </div>

            <!-- Professional Social Links with SVGs -->
            <div class="hero-socials-group" aria-label="Social Profiles">
              <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" class="hero-social-btn magnetic-btn" title="GitHub Profile" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" class="hero-social-btn magnetic-btn" title="LinkedIn Profile" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#contact" class="hero-social-btn magnetic-btn" title="Email Direct" aria-label="Contact">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l9.518 7.713 9.518-7.713v11.817h-19.036z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Side: Glowing Sun Radial Circle, Developer Stage & Floating Dev Badges -->
        <div class="hero-right" data-reveal="fade-left" data-reveal-delay="2">
          <div class="portrait-stage">
            <!-- Glowing Orange Radial Sun -->
            <div class="orange-sun-circle" id="hero-sun" aria-hidden="true"></div>

            <!-- Floating Software Development Decorative Badges -->
            <div class="floating-dev-badge badge-top-right magnetic-btn" aria-hidden="true">
              <span class="badge-icon">&lt;/&gt;</span>
              <span class="badge-text">C# 12 &bull; .NET 8</span>
            </div>
            <div class="floating-dev-badge badge-mid-left magnetic-btn" aria-hidden="true">
              <span class="badge-icon">&#x2601;</span>
              <span class="badge-text">Azure Cloud</span>
            </div>
            <div class="floating-dev-badge badge-bottom-right magnetic-btn" aria-hidden="true">
              <span class="badge-icon">&#x25C6;</span>
              <span class="badge-text">Clean CQRS</span>
            </div>

            <!-- Person Portrait Wrapper (Circular Glowing Frame) -->
            <div class="person-wrapper" id="person-stage">
              <div class="hero-profile-circle interactive-card" id="hero-profile-avatar">
                <!-- Fallback Silhouette & Monogram when no custom image is loaded -->
                <div class="hero-avatar-fallback" id="hero-avatar-fallback">
                  <div class="avatar-fallback-silhouette">
                    <svg viewBox="0 0 200 220" fill="none" class="avatar-silhouette-svg" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="70" r="42" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(232, 93, 54, 0.4)" stroke-width="1.5" stroke-dasharray="4 4" />
                      <path d="M25 210C25 150 60 135 100 135C140 135 175 150 175 210" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(232, 93, 54, 0.35)" stroke-width="1.5" stroke-dasharray="4 4" />
                    </svg>
                  </div>
                  <div class="avatar-fallback-badge">
                    <span class="avatar-fallback-initial">P</span>
                    <span class="avatar-fallback-text">SAI PAVAN</span>
                  </div>
                  <span class="avatar-fallback-upload-hint">assets/hero-person.png</span>
                </div>

                <!-- Ready for User Photo (smoothly displayed if src provided) -->
                <img
                  src=""
                  alt="Sai Pavan - .NET Software Engineer"
                  class="hero-avatar-img"
                  id="hero-person-img"
                  style="display: none;"
                  loading="lazy"
                />
              </div>
            </div>

            <!-- Signature Floating Orange Circular Sticker -->
            <a href="#contact" class="hire-sticker magnetic-btn" title="Click to get in touch">
              <span class="sticker-text">HIRE ME NOW</span>
            </a>
          </div>
        </div>

      </div>

      <!-- Giant Name Backdrop Watermark (Behind Content, Zero Collision) -->
      <div class="giant-name-backdrop" id="hero-giant-name" aria-hidden="true">
        <span class="giant-name-text">SAI PAVAN</span>
      </div>

      <!-- Quick Metrics Strip -->
      <div class="container">
        <div class="metrics-bar interactive-card" data-reveal="fade-up" data-reveal-delay="3">
          @for (metric of metrics; track metric.label) {
            <div class="metric-item">
              <span
                class="metric-number"
                [attr.data-counter]="metric.target"
                [attr.data-counter-decimals]="metric.decimals ?? null"
                [attr.data-counter-prefix]="metric.prefix ?? null"
                [attr.data-counter-suffix]="metric.suffix ?? null"
              >{{ metric.displayText }}</span>
              <span class="metric-label">{{ metric.label }}</span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly state = inject(PortfolioStateService);
  readonly metrics = HERO_METRICS;
}
