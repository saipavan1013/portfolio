import { Component, ElementRef, HostListener, inject, viewChild } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';
import { NAV_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-header-nav',
  standalone: true,
  styles: [':host { display: contents; }'],
  template: `
    <!-- Top Navigation Bar -->
    <header class="portix-header">
      <div class="container header-container">
        <!-- Logo & Scroll-Docked Profile Avatar -->
        <a href="#hero" class="brand-logo" id="header-brand-logo" aria-label="Sai Pavan Portfolio Home">
          <div class="nav-profile-slot" id="nav-profile-slot" aria-hidden="true">
            <div class="nav-profile-avatar" id="nav-profile-avatar">
              <img src="" alt="Sai Pavan" class="nav-avatar-photo" id="nav-avatar-photo" style="display: none;" />
              <div class="nav-avatar-fallback" id="nav-avatar-fallback">
                <span class="nav-fallback-initial">P</span>
              </div>
            </div>
          </div>
          <span class="logo-text">PAVAN</span>
          <span class="logo-dot"></span>
        </a>

        <!-- Center Nav Links -->
        <nav class="center-nav" aria-label="Main Navigation">
          <ul class="nav-links">
            @for (item of desktopNavItems; track item.href) {
              <li>
                <a
                  [href]="item.href"
                  class="nav-item"
                  [class.active]="state.activeSectionId() === item.href.slice(1)"
                >{{ item.label }}</a>
              </li>
            }
          </ul>
        </nav>

        <!-- Right Action: Portix Signature [->] LET'S TALK Button -->
        <div class="header-right">
          <a href="#contact" class="btn-talk magnetic-btn" aria-label="Let's Talk">
            <span class="btn-talk-arrow">&rarr;</span>
            <span class="btn-talk-label">LET'S TALK</span>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button
            #menuToggle
            type="button"
            class="menu-toggle"
            id="menu-toggle"
            aria-label="Toggle navigation menu"
            [attr.aria-expanded]="state.mobileMenuOpen()"
            aria-controls="mobile-dropdown"
            (click)="state.toggleMobileMenu()"
          >
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Navigation -->
      <div #mobileDropdown class="mobile-dropdown" id="mobile-dropdown" [class.open]="state.mobileMenuOpen()">
        @for (item of allNavItems; track item.href) {
          <a
            [href]="item.href"
            class="mobile-nav-link"
            [class.active]="state.activeSectionId() === item.href.slice(1)"
            (click)="state.closeMobileMenu()"
          >{{ item.label }}</a>
        }
        <a href="#contact" class="btn-talk mobile-talk" (click)="state.closeMobileMenu()">
          <span class="btn-talk-arrow">&rarr;</span>
          <span class="btn-talk-label">LET'S TALK</span>
        </a>
      </div>
    </header>

    <!-- Flying Profile Avatar Clone Portal for Scroll-driven FLIP Flight to Navbar -->
    <div class="flying-profile-clone" id="flying-profile-clone" aria-hidden="true"></div>
  `,
})
export class HeaderNavComponent {
  readonly state = inject(PortfolioStateService);
  readonly allNavItems = NAV_ITEMS;
  readonly desktopNavItems = NAV_ITEMS.filter((item) => !item.mobileOnly);

  private readonly menuToggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly mobileDropdown = viewChild<ElementRef<HTMLDivElement>>('mobileDropdown');

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    const toggleEl = this.menuToggle()?.nativeElement;
    const dropdownEl = this.mobileDropdown()?.nativeElement;
    if (!target || !toggleEl || !dropdownEl) return;

    if (!toggleEl.contains(target) && !dropdownEl.contains(target)) {
      this.state.closeMobileMenu();
    }
  }
}
