import { Component, inject } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-resume-modal',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <div
      class="modal-backdrop"
      id="resume-modal"
      [class.open]="state.resumeModalOpen()"
      [attr.aria-hidden]="!state.resumeModalOpen()"
      (click)="onBackdropClick($event)"
    >
      <div class="modal-dialog resume-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-resume-title">
        <button type="button" class="modal-close" (click)="state.closeResumeModal()" aria-label="Close resume modal">&times;</button>

        <div class="resume-modal-header">
          <div>
            <h3 id="modal-resume-title">SAI PAVAN</h3>
            <p class="resume-subheading">.NET Software Engineer &bull; 1.5+ Years Production Experience</p>
          </div>
          <div class="resume-quick-contact">
            <span>saipavan7536&#64;gmail.com</span>
            <span>github.com/your-username</span>
          </div>
        </div>

        <div class="resume-modal-body">

          <!-- Summary -->
          <div class="resume-doc-section">
            <h4 class="resume-doc-heading">EXECUTIVE PROFILE</h4>
            <p>
              Results-driven .NET Software Engineer with 1.5+ years of hands-on production experience architecting distributed enterprise microservices, RESTful Web APIs, and high-performance relational databases. Proficient in Clean Architecture, CQRS (MediatR), Entity Framework Core, Redis distributed caching, and Docker containerization on Azure. Passionate about decoupled, resilient, and test-driven software engineering.
            </p>
          </div>

          <!-- Technical Proficiencies -->
          <div class="resume-doc-section">
            <h4 class="resume-doc-heading">CORE TECHNICAL PROFICIENCIES</h4>
            <div class="resume-skills-block">
              <p><strong>Languages:</strong> C# 12, SQL (T-SQL, PostgreSQL), TypeScript, JavaScript</p>
              <p><strong>Frameworks &amp; APIs:</strong> ASP.NET Core 8, Minimal APIs, EF Core, Dapper, SignalR, MediatR, Hangfire</p>
              <p><strong>Architecture &amp; Patterns:</strong> Clean Architecture, Domain-Driven Design (DDD), CQRS, Result Pattern, SOLID</p>
              <p><strong>Databases &amp; Cloud:</strong> Microsoft SQL Server, PostgreSQL, Redis, Microsoft Azure, Docker, GitHub Actions</p>
              <p><strong>Testing &amp; Tools:</strong> xUnit, Moq, FluentAssertions, Visual Studio 2022, Postman, Git</p>
            </div>
          </div>

          <!-- Professional Experience -->
          <div class="resume-doc-section">
            <h4 class="resume-doc-heading">PROFESSIONAL EXPERIENCE</h4>

            <div class="resume-job">
              <div class="job-header">
                <span class="job-title">Associate Software Engineer (.NET) &bull; TechCorp Solutions</span>
                <span class="job-dates">2024 &mdash; Present</span>
              </div>
              <ul class="job-bullets">
                <li>Designed and shipped 12+ RESTful Web APIs in ASP.NET Core 8 using MediatR CQRS and FluentValidation.</li>
                <li>Profiled and indexed SQL Server queries, dropping high-traffic endpoint latency by 35%.</li>
                <li>Integrated Redis cache layers for product catalogs, reducing recurring database hits by over 50%.</li>
                <li>Authored xUnit and Moq automated tests, increasing test coverage from 60% to 82%.</li>
                <li>Built multi-stage Dockerfiles and automated CI/CD pipelines deploying to Azure App Services.</li>
              </ul>
            </div>

            <div class="resume-job">
              <div class="job-header">
                <span class="job-title">Junior .NET Developer Intern &bull; CloudInnovate Labs</span>
                <span class="job-dates">Earlier &bull; 6 Months</span>
              </div>
              <ul class="job-bullets">
                <li>Assisted in migrating legacy .NET Framework 4.8 endpoints to modern .NET 6 Web APIs.</li>
                <li>Authored EF Core database migrations and complex LINQ reporting view queries.</li>
                <li>Participated in daily Agile standups, code reviews, and defect triage.</li>
              </ul>
            </div>
          </div>

          <!-- Education & Certifications -->
          <div class="resume-doc-section">
            <h4 class="resume-doc-heading">EDUCATION &amp; CERTIFICATIONS</h4>
            <p><strong>Bachelor of Technology in Computer Science &amp; Engineering</strong> &mdash; 2020 &ndash; 2024</p>
            <p><strong>Microsoft Certified: Azure Fundamentals (AZ-900)</strong> &mdash; 2024</p>
            <p><strong>Clean Architecture &amp; DDD in .NET</strong> &mdash; Enterprise .NET Academy</p>
          </div>

          <!-- Modal Actions Bar -->
          <div class="resume-actions-bar">
            <a href="assets/Sai_Pavan_Resume.pdf" download="Sai_Pavan_Resume.pdf" class="btn-card-primary magnetic-btn" id="resume-download-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
              <span>DOWNLOAD PDF</span>
            </a>
            <button type="button" class="btn-card-secondary magnetic-btn" (click)="state.printResume()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
              <span>PRINT / SAVE AS PDF</span>
            </button>
            <button type="button" class="btn-card-ghost" (click)="state.closeResumeModal()">CLOSE</button>
          </div>

        </div>
      </div>
    </div>
  `,
})
export class ResumeModalComponent {
  readonly state = inject(PortfolioStateService);

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.state.closeResumeModal();
    }
  }
}
