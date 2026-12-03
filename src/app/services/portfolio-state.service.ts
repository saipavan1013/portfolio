import { Injectable, computed, signal } from '@angular/core';
import { PROJECT_ARCHITECTURES, ProjectArchitecture } from '../data/portfolio.data';

@Injectable({
  providedIn: 'root',
})
export class PortfolioStateService {
  readonly activeProjectId = signal<string | null>(null);
  readonly resumeModalOpen = signal<boolean>(false);

  readonly activeProject = computed<ProjectArchitecture | null>(() => {
    const id = this.activeProjectId();
    return id ? (PROJECT_ARCHITECTURES[id] ?? null) : null;
  });

  readonly isAnyModalOpen = computed<boolean>(
    () => this.activeProjectId() !== null || this.resumeModalOpen()
  );

  readonly toastMessage = signal<string>('');
  readonly toastVisible = signal<boolean>(false);

  readonly activeSectionId = signal<string>('');
  readonly copyBtnText = signal<string>('COPY');
  readonly showScrollUp = signal<boolean>(false);
  readonly mobileMenuOpen = signal<boolean>(false);

  autoScrollStopped = false;

  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  openProjectModal(projectId: string): void {
    if (!PROJECT_ARCHITECTURES[projectId]) return;
    this.activeProjectId.set(projectId);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeProjectModal(): void {
    this.activeProjectId.set(null);
    if (!this.resumeModalOpen() && typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  openResumeModal(): void {
    this.resumeModalOpen.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeResumeModal(): void {
    this.resumeModalOpen.set(false);
    if (this.activeProjectId() === null && typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  printResume(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  showToast(message: string): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastMessage.set(message);
    this.toastVisible.set(true);
    this.toastTimer = setTimeout(() => {
      this.toastVisible.set(false);
    }, 3500);
  }

  copyEmailToClipboard(email = 'saipavan7536@gmail.com'): void {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      this.showToast('Unable to copy email. Please copy manually: ' + email);
      return;
    }

    navigator.clipboard
      .writeText(email)
      .then(() => {
        this.copyBtnText.set('COPIED!');
        this.showToast('Email address copied to clipboard!');
        if (this.copyTimer) {
          clearTimeout(this.copyTimer);
        }
        this.copyTimer = setTimeout(() => {
          this.copyBtnText.set('COPY');
        }, 2500);
      })
      .catch(() => {
        this.showToast('Unable to copy email. Please copy manually: ' + email);
      });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
