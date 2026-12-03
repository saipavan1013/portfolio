import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PortfolioStateService } from './services/portfolio-state.service';

describe('App', () => {
  beforeEach(async () => {
    if (!window.matchMedia) {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query: string) => ({
          matches: false,
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => false,
        }),
      });
    }

    if (!('IntersectionObserver' in window)) {
      class MockIntersectionObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
      Object.defineProperty(window, 'IntersectionObserver', {
        writable: true,
        value: MockIntersectionObserver,
      });
    }

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the hero headline, all 8 sections, and single floating scroll-up button', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1.hero-headline')?.textContent).toContain('Sai Pavan');
    expect(compiled.querySelectorAll('section[id]').length).toBe(8);
    expect(compiled.querySelectorAll('.stack-card').length).toBe(4);
    expect(compiled.querySelector('#floating-scroll-up')).toBeTruthy();
    expect(compiled.querySelector('#floating-scroll-dock')).toBeNull();
  });

  it('should open and close project architecture modal and resume modal', async () => {
    const fixture = TestBed.createComponent(App);
    const state = TestBed.inject(PortfolioStateService);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    state.openProjectModal('project-1');
    fixture.detectChanges();
    expect(compiled.querySelector('#project-modal')?.classList.contains('open')).toBe(true);
    expect(compiled.querySelector('#modal-project-title')?.textContent).toContain('[Zentix]');

    state.closeProjectModal();
    fixture.detectChanges();
    expect(compiled.querySelector('#project-modal')?.classList.contains('open')).toBe(false);

    state.openResumeModal();
    fixture.detectChanges();
    expect(compiled.querySelector('#resume-modal')?.classList.contains('open')).toBe(true);

    state.closeResumeModal();
    fixture.detectChanges();
    expect(compiled.querySelector('#resume-modal')?.classList.contains('open')).toBe(false);
  });

  it('should stop auto-scroll permanently when user scrolls manually', async () => {
    const fixture = TestBed.createComponent(App);
    const state = TestBed.inject(PortfolioStateService);
    state.autoScrollStopped = false;
    fixture.detectChanges();
    await fixture.whenStable();

    window.dispatchEvent(new Event('wheel'));
    expect(state.autoScrollStopped).toBe(true);
  });
});
