import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-education" id="education">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>ACADEMIC &amp; CREDENTIALS</span>
          </div>
          <h2 class="section-heading">EDUCATION &amp; CERTIFICATIONS</h2>
          <p class="section-description">
            Formal computer science foundation complemented by continuous professional learning and verified technical accreditations.
          </p>
        </div>

        <div class="edu-cert-grid">

          <!-- Education Column -->
          <div class="edu-column">
            <h3 class="sub-col-title">Academic Degree</h3>

            <div class="edu-card interactive-card" data-reveal="fade-up">
              <div class="edu-icon-badge">&#127891;</div>
              <div class="edu-body">
                <span class="edu-year">2020 &mdash; 2024</span>
                <h4 class="edu-degree">Bachelor of Technology in Computer Science &amp; Engineering</h4>
                <p class="edu-institution">State Technical University <span class="edu-note">[Placeholder Institution]</span></p>
                <p class="edu-desc">
                  Focused on Data Structures, Relational Database Theory, Distributed Systems, Operating Systems, and Object-Oriented Software Design. Graduated with First Class Honors.
                </p>
              </div>
            </div>
          </div>

          <!-- Certifications Column -->
          <div class="cert-column">
            <h3 class="sub-col-title">Professional Certifications</h3>

            @for (cert of certifications; track cert.name) {
              <div class="cert-card interactive-card" data-reveal="fade-up" [attr.data-reveal-delay]="cert.revealDelay">
                <div class="cert-header">
                  <span class="cert-issuer">{{ cert.issuer }}</span>
                  <span class="cert-status-badge">{{ cert.status }}</span>
                </div>
                <h4 class="cert-name">{{ cert.name }}</h4>
                <p class="cert-meta">{{ cert.meta }}</p>
                <div class="cert-footer">
                  <span class="cert-id">{{ cert.credentialLabel }}</span>
                  <a [href]="cert.verifyUrl" target="_blank" rel="noopener noreferrer" class="cert-link">VERIFY &nearr;</a>
                </div>
              </div>
            }
          </div>

        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly certifications = CERTIFICATIONS;
}
