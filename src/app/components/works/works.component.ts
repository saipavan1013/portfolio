import { Component, inject } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-works',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-works" id="works">
      <div class="container">
        <div class="section-title-wrap" data-reveal="fade-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 class="section-heading">SELECTED WORKS</h2>
          <p class="section-description">
            Scroll down to see the case studies stack like a deck of cards. Scroll up and they peel away.
          </p>
        </div>

        <!-- Stacking Cards Deck Container -->
        <div class="stacking-cards-container" id="stacking-cards-deck">

          <!-- Stack Card 01: Zentix Core -->
          <article class="stack-card interactive-card" id="work-card-0" data-card-index="0" [style.--card-index]="0">
            <div class="stack-card-inner">
              <div class="stack-card-content">
                <div class="work-card-top">
                  <span class="work-num">01 / CASE STUDY</span>
                  <span class="work-tag">Backend &bull; Microservices</span>
                </div>

                <h3 class="work-title">[Zentix] E-Commerce Core &amp; Distributed Order Engine</h3>

                <p class="work-desc">
                  High-throughput distributed order placement and payment orchestration engine built on <strong>ASP.NET Core 8</strong>, <strong>MediatR (CQRS)</strong>, and <strong>RabbitMQ</strong>. Employs the Transactional Outbox pattern to guarantee idempotency and zero lost checkout events.
                </p>

                <div class="work-highlights">
                  <div>&bull; RabbitMQ event bus with Dead-Letter Queues for resilient asynchronous order flows.</div>
                  <div>&bull; Redis distributed caching reducing catalog query load by 45%.</div>
                  <div>&bull; Docker Compose multi-container setup (API, SQL Server, Redis, RabbitMQ).</div>
                </div>

                <div class="work-tech-tags">
                  <span>.NET 8</span>
                  <span>C# 12</span>
                  <span>MediatR</span>
                  <span>RabbitMQ</span>
                  <span>EF Core</span>
                  <span>SQL Server</span>
                  <span>Redis</span>
                  <span>Docker</span>
                </div>

                <div class="work-actions">
                  <button type="button" class="btn-card-primary magnetic-btn" (click)="state.openProjectModal('project-1')">
                    <span>ARCHITECTURE DETAILS</span>
                    <span class="arrow">&nearr;</span>
                  </button>
                  <a href="https://github.com/your-username/zentix-microservices" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>GITHUB REPO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                  <a href="https://zentix-demo.your-domain.com/swagger" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>LIVE DEMO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                </div>
              </div>

              <!-- Right Visual Accent Box with Radar Pulse & Metrics -->
              <div class="stack-card-preview">
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="45" data-counter-suffix="%">45%</span>
                  <span class="metric-txt">DB Load Reduction</span>
                </div>
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="85" data-counter-prefix="< " data-counter-suffix="ms">&lt; 85ms</span>
                  <span class="metric-txt">Checkout Latency</span>
                </div>
                <div class="preview-badge-status">
                  <span class="status-dot-active"></span>
                  <span>Event Bus Idempotent</span>
                </div>
              </div>
            </div>
          </article>

          <!-- Stack Card 02: Lumio Analytics -->
          <article class="stack-card interactive-card" id="work-card-1" data-card-index="1" [style.--card-index]="1">
            <div class="stack-card-inner">
              <div class="stack-card-content">
                <div class="work-card-top">
                  <span class="work-num">02 / CASE STUDY</span>
                  <span class="work-tag">SaaS &bull; Financial Analytics</span>
                </div>

                <h3 class="work-title">[Lumio] Multi-Tenant SaaS Financial Analytics API</h3>

                <p class="work-desc">
                  Secure multi-tenant SaaS REST API built for automated subscription billing cycles and instant balance-sheet generation. Implements a <strong>hybrid ORM architecture</strong>: <strong>Entity Framework Core</strong> for transactional writes and <strong>Dapper</strong> for high-speed read queries.
                </p>

                <div class="work-highlights">
                  <div>&bull; Strict tenant data isolation via dynamic database schema resolution &amp; global query filters.</div>
                  <div>&bull; JWT authentication with custom claims-based permissions and RBAC access policies.</div>
                  <div>&bull; Hangfire automated worker instances executing invoice generation and reconciliation routines.</div>
                </div>

                <div class="work-tech-tags">
                  <span>ASP.NET Core</span>
                  <span>PostgreSQL</span>
                  <span>Dapper</span>
                  <span>EF Core</span>
                  <span>Hangfire</span>
                  <span>JWT Auth</span>
                  <span>xUnit</span>
                </div>

                <div class="work-actions">
                  <button type="button" class="btn-card-primary magnetic-btn" (click)="state.openProjectModal('project-2')">
                    <span>ARCHITECTURE DETAILS</span>
                    <span class="arrow">&nearr;</span>
                  </button>
                  <a href="https://github.com/your-username/lumio-financial-saas" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>GITHUB REPO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                  <a href="https://lumio-demo.your-domain.com" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>LIVE DEMO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                </div>
              </div>

              <!-- Right Visual Accent Box -->
              <div class="stack-card-preview">
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="10" data-counter-suffix="x">10x</span>
                  <span class="metric-txt">Faster Query Speed</span>
                </div>
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="100" data-counter-suffix="%">100%</span>
                  <span class="metric-txt">Tenant Data Isolation</span>
                </div>
                <div class="preview-badge-status">
                  <span class="status-dot-active"></span>
                  <span>Multi-Tenant Active</span>
                </div>
              </div>
            </div>
          </article>

          <!-- Stack Card 03: Arkeo Telemetry -->
          <article class="stack-card interactive-card" id="work-card-2" data-card-index="2" [style.--card-index]="2">
            <div class="stack-card-inner">
              <div class="stack-card-content">
                <div class="work-card-top">
                  <span class="work-num">03 / CASE STUDY</span>
                  <span class="work-tag">Full Stack &bull; Real-Time WebSockets</span>
                </div>

                <h3 class="work-title">[Arkeo] Real-Time Logistics &amp; Fleet Telemetry Hub</h3>

                <p class="work-desc">
                  Live asset telemetry and driver status monitoring platform. Built using <strong>ASP.NET Core SignalR</strong> for bidirectional WebSocket streaming, connected to an interactive <strong>Blazor WebAssembly</strong> frontend executing native C# code in the client browser.
                </p>

                <div class="work-highlights">
                  <div>&bull; Real-time GPS coordinate streaming with SignalR Hubs and auto-fallback to SSE.</div>
                  <div>&bull; Client-side connection resilience featuring automated exponential backoff reconnection.</div>
                  <div>&bull; Structured telemetry ingestion with Serilog piped into a centralized Seq dashboard.</div>
                </div>

                <div class="work-tech-tags">
                  <span>SignalR</span>
                  <span>Blazor WASM</span>
                  <span>C# 12</span>
                  <span>EF Core</span>
                  <span>WebSockets</span>
                  <span>Serilog</span>
                  <span>Leaflet</span>
                </div>

                <div class="work-actions">
                  <button type="button" class="btn-card-primary magnetic-btn" (click)="state.openProjectModal('project-3')">
                    <span>ARCHITECTURE DETAILS</span>
                    <span class="arrow">&nearr;</span>
                  </button>
                  <a href="https://github.com/your-username/arkeo-fleet-telemetry" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>GITHUB REPO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                  <a href="https://arkeo-demo.your-domain.com" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>LIVE DEMO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                </div>
              </div>

              <!-- Right Visual Accent Box -->
              <div class="stack-card-preview">
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="50" data-counter-prefix="< " data-counter-suffix="ms">&lt; 50ms</span>
                  <span class="metric-txt">Stream Latency</span>
                </div>
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="10" data-counter-suffix="k+">10k+</span>
                  <span class="metric-txt">Telemetry Packets / sec</span>
                </div>
                <div class="preview-badge-status">
                  <span class="status-dot-active"></span>
                  <span>WebSocket Streaming</span>
                </div>
              </div>
            </div>
          </article>

          <!-- Stack Card 04: Novu Template -->
          <article class="stack-card interactive-card" id="work-card-3" data-card-index="3" [style.--card-index]="3">
            <div class="stack-card-inner">
              <div class="stack-card-content">
                <div class="work-card-top">
                  <span class="work-num">04 / CASE STUDY</span>
                  <span class="work-tag">Enterprise Template &bull; Open Source</span>
                </div>

                <h3 class="work-title">[Novu] Modular Clean Architecture Starter Template</h3>

                <p class="work-desc">
                  Production-ready, opinionated boilerplate adhering to Clean Architecture and Domain-Driven Design principles. Configured with MediatR CQRS, Result/Error pattern, RFC 7807 ProblemDetails middleware, Swagger OpenAPI, and automated CI/CD pipelines.
                </p>

                <div class="work-highlights">
                  <div>&bull; Strict 4-layer separation of concerns: Domain, Application, Infrastructure, and API.</div>
                  <div>&bull; Functional Result pattern eliminating unhandled business rule exceptions.</div>
                  <div>&bull; GitHub Actions automated test suite execution (xUnit) and automated Docker Hub image pushes.</div>
                </div>

                <div class="work-tech-tags">
                  <span>Clean Architecture</span>
                  <span>.NET 8</span>
                  <span>MediatR</span>
                  <span>FluentValidation</span>
                  <span>xUnit</span>
                  <span>CI/CD</span>
                  <span>Docker</span>
                </div>

                <div class="work-actions">
                  <button type="button" class="btn-card-primary magnetic-btn" (click)="state.openProjectModal('project-4')">
                    <span>ARCHITECTURE DETAILS</span>
                    <span class="arrow">&nearr;</span>
                  </button>
                  <a href="https://github.com/your-username/novu-clean-architecture" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>GITHUB REPO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                  <a href="https://github.com/your-username/novu-clean-architecture#readme" target="_blank" rel="noopener noreferrer" class="btn-card-ghost magnetic-btn">
                    <span>LIVE DEMO</span>
                    <span class="arrow">&nearr;</span>
                  </a>
                </div>
              </div>

              <!-- Right Visual Accent Box -->
              <div class="stack-card-preview">
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="100" data-counter-suffix="%">100%</span>
                  <span class="metric-txt">Pure Domain Isolation</span>
                </div>
                <div class="preview-metric-box">
                  <span class="metric-val" data-counter="85" data-counter-suffix="%+">85%+</span>
                  <span class="metric-txt">Automated Test Coverage</span>
                </div>
                <div class="preview-badge-status">
                  <span class="status-dot-active"></span>
                  <span>CI/CD Passing</span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>
  `,
})
export class WorksComponent {
  readonly state = inject(PortfolioStateService);
}
