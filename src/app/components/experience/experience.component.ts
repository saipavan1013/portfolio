import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-experience" id="experience">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>CAREER PROGRESSION</span>
          </div>
          <h2 class="section-heading">WORK EXPERIENCE</h2>
          <p class="section-description">
            Hands-on production track record delivering enterprise Web APIs, optimizing database latencies, and integrating resilient cloud infrastructure.
          </p>
        </div>

        <!-- Vertical Timeline Structure -->
        <div class="vertical-timeline">

          <!-- Role 1: Associate Software Engineer -->
          <div class="timeline-item" data-reveal="fade-up">
            <div class="timeline-node">
              <span class="node-dot"></span>
            </div>

            <div class="timeline-content interactive-card">
              <div class="timeline-header">
                <div class="timeline-meta">
                  <span class="exp-period">2024 &mdash; PRESENT</span>
                  <span class="exp-badge">1.5 YEARS PRODUCTION</span>
                </div>
                <h3 class="exp-role-title">Associate Software Engineer (.NET)</h3>
                <p class="exp-company">TechCorp Solutions &bull; <span class="location">Hybrid / Full-Time</span></p>
              </div>

              <ul class="exp-points">
                <li>
                  <strong>Microservices &amp; API Development:</strong> Designed and implemented 12+ RESTful Web API endpoints using ASP.NET Core 8, adhering to CQRS principles with MediatR and FluentValidation.
                </li>
                <li>
                  <strong>Database Query Optimization:</strong> Profiled SQL Server queries and EF Core execution plans; reduced high-frequency endpoint latency by <strong>35%</strong> using indexed views and <code>AsNoTracking</code> projections.
                </li>
                <li>
                  <strong>Distributed Caching:</strong> Integrated Redis cache layers for product catalogs and user sessions, dropping recurrent database hits by over <strong>50%</strong>.
                </li>
                <li>
                  <strong>Automated Testing:</strong> Authored extensive unit and integration tests using xUnit, Moq, and FluentAssertions, lifting test coverage from 60% to <strong>82%</strong>.
                </li>
                <li>
                  <strong>Docker &amp; CI/CD:</strong> Configured Docker multi-stage containers and automated GitHub Actions pipelines delivering automated builds to Azure App Services.
                </li>
              </ul>

              <div class="exp-tags">
                <span>C# 12</span>
                <span>ASP.NET Core 8</span>
                <span>EF Core</span>
                <span>SQL Server</span>
                <span>Redis</span>
                <span>Docker</span>
                <span>Azure</span>
              </div>
            </div>
          </div>

          <!-- Role 2: Junior .NET Developer / Intern -->
          <div class="timeline-item" data-reveal="fade-up">
            <div class="timeline-node">
              <span class="node-dot"></span>
            </div>

            <div class="timeline-content interactive-card">
              <div class="timeline-header">
                <div class="timeline-meta">
                  <span class="exp-period">EARLIER</span>
                  <span class="exp-badge">6 MONTHS FELLOWSHIP</span>
                </div>
                <h3 class="exp-role-title">Junior .NET Developer / Software Intern</h3>
                <p class="exp-company">CloudInnovate Labs &bull; <span class="location">On-Site / Full-Time</span></p>
              </div>

              <ul class="exp-points">
                <li>Assisted senior developers in migrating legacy .NET Framework 4.8 endpoints to modern .NET 6 Web APIs.</li>
                <li>Created database migration scripts with EF Core and wrote LINQ queries for financial reporting views.</li>
                <li>Participated in bi-weekly Agile/Scrum sprints, daily standups, code reviews, and bug resolution tickets.</li>
              </ul>

              <div class="exp-tags">
                <span>C#</span>
                <span>.NET 6</span>
                <span>MSSQL</span>
                <span>LINQ</span>
                <span>Git</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Architect Endorsement Card -->
        <div class="testimonial-card interactive-card" data-reveal="fade-up">
          <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="quote">
            &ldquo;Working with me has been an incredible experience. Exceptional grasp of Clean Architecture, proactively eliminated high-latency database queries with EF Core profiling, and delivered reliable .NET microservices on tight deadlines.&rdquo;
          </p>
          <div class="author-info">
            <span class="name">Senior Backend Architect</span>
            <span class="org">Enterprise Cloud Platform</span>
          </div>
        </div>

      </div>
    </section>
  `,
})
export class ExperienceComponent {}
