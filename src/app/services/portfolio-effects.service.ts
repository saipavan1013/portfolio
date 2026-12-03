import { Injectable, inject } from '@angular/core';
import { PortfolioStateService } from './portfolio-state.service';

@Injectable({
  providedIn: 'root',
})
export class PortfolioEffectsService {
  private readonly state = inject(PortfolioStateService);
  private cleanups: Array<() => void> = [];
  private initialized = false;

  initAll(): void {
    if (this.initialized || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }
    this.initialized = true;

    this.initScrollProgressBar();
    this.initScrollReveal();
    this.initNumberCounters();
    this.initHeroParallax();
    this.initCardSpotlight();
    this.initMagneticButtons();
    this.initAmbientCursor();
    this.initStackingCards();
    this.initAutoScroll();
    this.initScrollToTopVisibility();
    this.initSmoothAnchorLinks();
    this.initScrollSpy();
    this.initProfileScrollFlight();
    this.initModalKeyboardDismiss();
  }

  destroyAll(): void {
    this.cleanups.forEach((fn) => fn());
    this.cleanups = [];
    this.initialized = false;
  }

  scrollToTop(): void {
    this.state.autoScrollStopped = true;
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  private addListener<K extends keyof WindowEventMap>(
    target: Window,
    type: K,
    listener: (ev: WindowEventMap[K]) => void,
    options?: boolean | AddEventListenerOptions
  ): void;
  private addListener<K extends keyof DocumentEventMap>(
    target: Document,
    type: K,
    listener: (ev: DocumentEventMap[K]) => void,
    options?: boolean | AddEventListenerOptions
  ): void;
  private addListener(
    target: EventTarget,
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void;
  private addListener(
    target: EventTarget,
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void {
    target.addEventListener(type, listener, options);
    this.cleanups.push(() => target.removeEventListener(type, listener, options));
  }

  /* ----------------------------------------------------
     Modal Escape Key Listener
     ---------------------------------------------------- */
  private initModalKeyboardDismiss(): void {
    this.addListener(window, 'keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        this.state.closeProjectModal();
        this.state.closeResumeModal();
      }
    });
  }

  /* ----------------------------------------------------
     ScrollSpy Active Nav Link Tracker
     ---------------------------------------------------- */
  private initScrollSpy(): void {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const updateActiveNav = () => {
      let currentId = '';
      sections.forEach((current) => {
        const rect = current.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 80) {
          currentId = current.getAttribute('id') ?? '';
        }
      });

      if (currentId && currentId !== this.state.activeSectionId()) {
        this.state.activeSectionId.set(currentId);
      }
    };

    this.addListener(window, 'scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ----------------------------------------------------
     Interactive Stacking Cards on Scroll
     ---------------------------------------------------- */
  private initStackingCards(): void {
    const cards = document.querySelectorAll<HTMLElement>('.stack-card');
    if (!cards.length) return;

    let ticking = false;

    const updateCardsOnScroll = () => {
      if (window.innerWidth <= 860) {
        cards.forEach((card) => {
          card.style.transform = '';
          card.style.filter = '';
        });
        ticking = false;
        return;
      }

      const windowHeight = window.innerHeight;

      cards.forEach((card, index) => {
        const targetStickyTop = 96 + index * 22;
        const nextCard = cards[index + 1];

        if (nextCard) {
          const nextRect = nextCard.getBoundingClientRect();
          const overlapStart = windowHeight;
          const overlapEnd = targetStickyTop + 50;

          let progress = 0;
          if (nextRect.top < overlapStart) {
            progress = (overlapStart - nextRect.top) / (overlapStart - overlapEnd);
            progress = Math.max(0, Math.min(1, progress));
          }

          const scale = 1 - progress * 0.05;
          const brightness = 1 - progress * 0.28;
          const translateY = progress * -4;

          card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
          card.style.filter = `brightness(${brightness})`;
        } else {
          card.style.transform = 'scale(1) translateY(0)';
          card.style.filter = 'brightness(1)';
        }
      });

      ticking = false;
    };

    this.addListener(
      window,
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateCardsOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    this.addListener(window, 'resize', updateCardsOnScroll);

    updateCardsOnScroll();
  }

  /* ----------------------------------------------------
     Scroll Progress Bar
     ---------------------------------------------------- */
  private initScrollProgressBar(): void {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    const updateProgress = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${progress}%`;
    };

    this.addListener(window, 'scroll', updateProgress, { passive: true });
    this.addListener(window, 'resize', updateProgress);
    updateProgress();
  }

  /* ----------------------------------------------------
     Smooth Staggered Scroll Reveal
     ---------------------------------------------------- */
  private initScrollReveal(): void {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!revealElements.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealElements.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
    this.cleanups.push(() => observer.disconnect());
  }

  /* ----------------------------------------------------
     Telemetry & Metric Number Counters
     ---------------------------------------------------- */
  private initNumberCounters(): void {
    const counters = document.querySelectorAll<HTMLElement>('[data-counter]');
    if (!counters.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animateCounter = (el: HTMLElement) => {
      const target = parseFloat(el.getAttribute('data-counter') || '0') || 0;
      const decimals = parseInt(el.getAttribute('data-counter-decimals') || '0', 10);
      const prefix = el.getAttribute('data-counter-prefix') || '';
      const suffix = el.getAttribute('data-counter-suffix') || '';
      const duration = 1600;
      const startTime = performance.now();

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = (target * ease).toFixed(decimals);

        el.textContent = `${prefix}${currentVal}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    counters.forEach((counter) => observer.observe(counter));
    this.cleanups.push(() => observer.disconnect());
  }

  /* ----------------------------------------------------
     Interactive Hero 3D Parallax
     ---------------------------------------------------- */
  private initHeroParallax(): void {
    const heroSection = document.getElementById('hero');
    const sun = document.getElementById('hero-sun');
    const stage = document.getElementById('person-stage');
    const giantName = document.getElementById('hero-giant-name');

    if (!heroSection || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;
    let animationFrameId: number | null = null;

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (sun) {
        sun.style.transform = `translate(${currentX * -18}px, ${currentY * -14}px)`;
      }
      if (stage) {
        stage.style.transform = `translate(${currentX * 12}px, ${currentY * 8}px)`;
      }
      if (giantName) {
        giantName.style.transform = `translate(${currentX * 6}px, ${currentY * 4}px)`;
      }

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001 || isHovering) {
        animationFrameId = requestAnimationFrame(updateParallax);
      } else {
        animationFrameId = null;
      }
    };

    this.addListener(heroSection, 'mousemove', (ev: Event) => {
      const e = ev as MouseEvent;
      const rect = heroSection.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      targetX = (e.clientX - centerX) / (rect.width / 2);
      targetY = (e.clientY - centerY) / (rect.height / 2);
      isHovering = true;

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateParallax);
      }
    });

    this.addListener(heroSection, 'mouseleave', () => {
      targetX = 0;
      targetY = 0;
      isHovering = false;
    });

    this.cleanups.push(() => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    });
  }

  /* ----------------------------------------------------
     Interactive Card Spotlight & 3D Tilt
     ---------------------------------------------------- */
  private initCardSpotlight(): void {
    const cards = document.querySelectorAll<HTMLElement>('.interactive-card');
    if (!cards.length || window.matchMedia('(hover: none)').matches) return;

    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    cards.forEach((card) => {
      const tiltTarget = card.classList.contains('stack-card')
        ? card.querySelector<HTMLElement>('.stack-card-inner') || card
        : card;

      this.addListener(card, 'mousemove', (ev: Event) => {
        if (window.innerWidth <= 860) return;
        const e = ev as MouseEvent;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        if (!isReducedMotion && tiltTarget) {
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = -((y - centerY) / centerY) * 4.5;
          const rotateY = ((x - centerX) / centerX) * 4.5;

          tiltTarget.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
            2
          )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
        }
      });

      this.addListener(card, 'mouseleave', () => {
        if (tiltTarget) {
          tiltTarget.style.transform = '';
        }
      });
    });
  }

  /* ----------------------------------------------------
     Magnetic Buttons Physics
     ---------------------------------------------------- */
  private initMagneticButtons(): void {
    const magneticBtns = document.querySelectorAll<HTMLElement>('.magnetic-btn');
    if (
      !magneticBtns.length ||
      window.matchMedia('(hover: none) or (prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    magneticBtns.forEach((btn) => {
      this.addListener(btn, 'mousemove', (ev: Event) => {
        const e = ev as MouseEvent;
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.25;
        const deltaY = (e.clientY - centerY) * 0.25;

        btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      });

      this.addListener(btn, 'mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ----------------------------------------------------
     Ambient Cursor Light Follower
     ---------------------------------------------------- */
  private initAmbientCursor(): void {
    const follower = document.getElementById('ambient-cursor-glow');
    if (
      !follower ||
      window.matchMedia('(hover: none) or (prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let mouseX = -500;
    let mouseY = -500;
    let currentX = -500;
    let currentY = -500;
    let isMoving = false;
    let animId: number | null = null;

    const render = () => {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;
      follower.style.transform = `translate(${currentX}px, ${currentY}px)`;

      if (isMoving) {
        animId = requestAnimationFrame(render);
      }
    };

    this.addListener(
      window,
      'mousemove',
      (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isMoving) {
          isMoving = true;
          follower.classList.add('active');
          animId = requestAnimationFrame(render);
        }
      },
      { passive: true }
    );

    this.addListener(document, 'mouseleave', () => {
      follower.classList.remove('active');
      isMoving = false;
    });

    this.cleanups.push(() => {
      if (animId !== null) cancelAnimationFrame(animId);
    });
  }

  /* ----------------------------------------------------
     Section-Wise Auto-Scroll Showcase Engine
     STOPS IMMEDIATELY & PERMANENTLY on manual scroll
     ---------------------------------------------------- */
  private initAutoScroll(): void {
    const PAUSE_PER_SECTION = 3600;
    const TRANSITION_DURATION = 1400;
    const BOTTOM_LOOP_PAUSE = 4000;

    let currentStopIndex = 0;
    let advanceTimer: ReturnType<typeof setTimeout> | null = null;
    let scrollAnimId: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const getElementDocumentTop = (element: HTMLElement | null) => {
      if (!element) return 0;
      const rect = element.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      return rect.top + scrollTop;
    };

    const getSectionStops = (): Array<{ id: string; targetY: number }> => {
      const stops: Array<{ id: string; targetY: number }> = [];
      const headerOffset = 70;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      const heroEl = document.getElementById('hero');
      if (heroEl) {
        stops.push({ id: 'hero', targetY: 0 });
      }

      const worksEl = document.getElementById('works');
      if (worksEl) {
        const isMobileCards = window.innerWidth <= 860;
        const worksTop = Math.max(0, getElementDocumentTop(worksEl) - 50);
        stops.push({ id: 'work-card-0', targetY: Math.min(worksTop, maxScroll) });

        for (let i = 1; i <= 3; i++) {
          const cardEl = document.getElementById(`work-card-${i}`);
          if (cardEl) {
            const topOffset = isMobileCards ? headerOffset + 12 : 96 + i * 22;
            const cardTargetY = Math.max(0, getElementDocumentTop(cardEl) - topOffset);
            const prevY = stops[stops.length - 1].targetY;
            stops.push({
              id: `work-card-${i}`,
              targetY: Math.min(Math.max(cardTargetY, prevY + 120), maxScroll),
            });
          }
        }
      }

      const remainingSections = [
        'skills',
        'about',
        'experience',
        'education',
        'exploring',
        'contact',
      ];
      remainingSections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const secTop = Math.max(0, getElementDocumentTop(el) - headerOffset);
          const prevY = stops.length ? stops[stops.length - 1].targetY : 0;
          stops.push({ id, targetY: Math.min(Math.max(secTop, prevY + 80), maxScroll) });
        }
      });

      return stops;
    };

    const smoothScrollTo = (targetY: number, duration: number, callback: () => void) => {
      if (scrollAnimId !== null) cancelAnimationFrame(scrollAnimId);

      const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) {
        if (!this.state.autoScrollStopped) callback();
        return;
      }

      const startTime = performance.now();

      const step = (currentTime: number) => {
        if (this.state.autoScrollStopped) {
          return;
        }

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = easeInOutCubic(progress);

        window.scrollTo(0, startY + distance * ease);

        if (progress < 1) {
          scrollAnimId = requestAnimationFrame(step);
        } else {
          window.scrollTo(0, targetY);
          if (!this.state.autoScrollStopped) callback();
        }
      };

      scrollAnimId = requestAnimationFrame(step);
    };

    const scheduleNextSection = (delay: number) => {
      if (this.state.autoScrollStopped) return;
      if (advanceTimer) clearTimeout(advanceTimer);

      advanceTimer = setTimeout(() => {
        if (this.state.autoScrollStopped || this.state.isAnyModalOpen()) return;

        const stops = getSectionStops();
        if (!stops.length) return;

        currentStopIndex++;
        if (currentStopIndex >= stops.length) {
          currentStopIndex = 0;
          smoothScrollTo(stops[0].targetY, 1800, () => {
            if (!this.state.autoScrollStopped) scheduleNextSection(PAUSE_PER_SECTION);
          });
        } else {
          const nextStop = stops[currentStopIndex];
          const isLastSection = currentStopIndex === stops.length - 1;
          const dwellTime = isLastSection ? BOTTOM_LOOP_PAUSE : PAUSE_PER_SECTION;

          smoothScrollTo(nextStop.targetY, TRANSITION_DURATION, () => {
            if (!this.state.autoScrollStopped) scheduleNextSection(dwellTime);
          });
        }
      }, delay);
    };

    const stopAutoScrollPermanently = () => {
      if (this.state.autoScrollStopped) return;
      this.state.autoScrollStopped = true;
      if (scrollAnimId !== null) {
        cancelAnimationFrame(scrollAnimId);
        scrollAnimId = null;
      }
      if (advanceTimer) {
        clearTimeout(advanceTimer);
        advanceTimer = null;
      }
    };

    this.addListener(window, 'wheel', stopAutoScrollPermanently, { passive: true });
    this.addListener(window, 'touchstart', stopAutoScrollPermanently, { passive: true });
    this.addListener(window, 'touchmove', stopAutoScrollPermanently, { passive: true });
    this.addListener(window, 'keydown', (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Spacebar'].includes(
          e.key
        )
      ) {
        stopAutoScrollPermanently();
      }
    });

    this.cleanups.push(() => {
      if (scrollAnimId !== null) cancelAnimationFrame(scrollAnimId);
      if (advanceTimer) clearTimeout(advanceTimer);
    });

    scheduleNextSection(PAUSE_PER_SECTION);
  }

  /* ----------------------------------------------------
     Single Floating Scroll-to-Top Button Visibility
     ---------------------------------------------------- */
  private initScrollToTopVisibility(): void {
    const toggleScrollUpButton = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const shouldShow = scrollY > 280;
      if (shouldShow !== this.state.showScrollUp()) {
        this.state.showScrollUp.set(shouldShow);
      }
    };

    this.addListener(window, 'scroll', toggleScrollUpButton, { passive: true });
    toggleScrollUpButton();
  }

  /* ----------------------------------------------------
     Smooth In-Page Anchor Navigation
     ---------------------------------------------------- */
  private initSmoothAnchorLinks(): void {
    this.addListener(document, 'click', (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  /* ----------------------------------------------------
     Scroll-Driven Profile Avatar Flight to Navbar (FLIP)
     ---------------------------------------------------- */
  private initProfileScrollFlight(): void {
    const heroAvatar = document.getElementById('hero-profile-avatar');
    const navSlot = document.getElementById('nav-profile-slot');
    const navAvatar = document.getElementById('nav-profile-avatar');
    const navPhoto = document.getElementById('nav-avatar-photo') as HTMLImageElement | null;
    const heroImg = document.getElementById('hero-person-img') as HTMLImageElement | null;
    const clone = document.getElementById('flying-profile-clone');

    if (!heroAvatar || !navSlot || !navAvatar || !clone) return;

    const syncAvatarImages = () => {
      if (heroImg && heroImg.getAttribute('src') && heroImg.getAttribute('src')?.trim() !== '') {
        const src = heroImg.getAttribute('src')!;
        heroImg.style.display = 'block';
        const fallback = document.getElementById('hero-avatar-fallback');
        if (fallback) fallback.style.display = 'none';

        if (navPhoto) {
          navPhoto.src = src;
          navPhoto.style.display = 'block';
          const navFallback = document.getElementById('nav-avatar-fallback');
          if (navFallback) navFallback.style.display = 'none';
        }
      }
    };

    syncAvatarImages();
    if (heroImg) {
      this.addListener(heroImg, 'load', syncAvatarImages);
    }

    const updateCloneContent = () => {
      const hasImage = heroImg && heroImg.style.display !== 'none' && heroImg.src;
      if (hasImage) {
        clone.innerHTML = `<img src="${heroImg.src}" alt="Sai Pavan" />`;
      } else {
        clone.innerHTML = `<div class="clone-fallback"><span class="clone-fallback-letter">P</span></div>`;
      }
    };

    let flightState: 'hero' | 'flying-to-nav' | 'nav' | 'flying-to-hero' = 'hero';
    let flightTimeout: ReturnType<typeof setTimeout> | null = null;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getScrollThreshold = (): number => {
      if (window.innerWidth > 1024) {
        return 95;
      }
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      const avatarDocTop = heroAvatar.getBoundingClientRect().top + scrollTop;
      return Math.max(95, avatarDocTop - 85);
    };

    const flyToNavbar = () => {
      if (flightTimeout) clearTimeout(flightTimeout);

      if (isReducedMotion) {
        flightState = 'nav';
        heroAvatar.style.opacity = '0';
        heroAvatar.style.visibility = 'hidden';
        navSlot.classList.add('active');
        navAvatar.style.opacity = '1';
        clone.style.display = 'none';
        return;
      }

      flightState = 'flying-to-nav';
      updateCloneContent();

      const heroRect = heroAvatar.getBoundingClientRect();
      navSlot.classList.add('active');
      const navRect = navAvatar.getBoundingClientRect();

      navAvatar.style.opacity = '0';
      heroAvatar.style.opacity = '0';

      clone.style.transition = 'none';
      clone.style.top = `${heroRect.top}px`;
      clone.style.left = `${heroRect.left}px`;
      clone.style.width = `${heroRect.width}px`;
      clone.style.height = `${heroRect.height}px`;
      clone.style.borderWidth = '3px';
      clone.style.display = 'block';
      clone.style.opacity = '1';

      void clone.offsetWidth;

      clone.style.transition = 'all 0.62s cubic-bezier(0.16, 1, 0.3, 1)';
      clone.style.top = `${navRect.top}px`;
      clone.style.left = `${navRect.left}px`;
      clone.style.width = `${navRect.width}px`;
      clone.style.height = `${navRect.height}px`;
      clone.style.borderWidth = '2px';

      flightTimeout = setTimeout(() => {
        clone.style.display = 'none';
        navAvatar.style.opacity = '1';
        heroAvatar.style.visibility = 'hidden';
        flightState = 'nav';
      }, 620);
    };

    const flyToHero = () => {
      if (flightTimeout) clearTimeout(flightTimeout);

      if (isReducedMotion) {
        flightState = 'hero';
        navSlot.classList.remove('active');
        heroAvatar.style.opacity = '1';
        heroAvatar.style.visibility = 'visible';
        clone.style.display = 'none';
        return;
      }

      flightState = 'flying-to-hero';
      updateCloneContent();

      const navRect = navAvatar.getBoundingClientRect();
      heroAvatar.style.visibility = 'visible';
      const heroRect = heroAvatar.getBoundingClientRect();

      navAvatar.style.opacity = '0';
      heroAvatar.style.opacity = '0';

      clone.style.transition = 'none';
      clone.style.top = `${navRect.top}px`;
      clone.style.left = `${navRect.left}px`;
      clone.style.width = `${navRect.width}px`;
      clone.style.height = `${navRect.height}px`;
      clone.style.borderWidth = '2px';
      clone.style.display = 'block';
      clone.style.opacity = '1';

      navSlot.classList.remove('active');
      void clone.offsetWidth;

      clone.style.transition = 'all 0.62s cubic-bezier(0.16, 1, 0.3, 1)';
      clone.style.top = `${heroRect.top}px`;
      clone.style.left = `${heroRect.left}px`;
      clone.style.width = `${heroRect.width}px`;
      clone.style.height = `${heroRect.height}px`;
      clone.style.borderWidth = '3px';

      flightTimeout = setTimeout(() => {
        clone.style.display = 'none';
        heroAvatar.style.opacity = '1';
        navAvatar.style.opacity = '1';
        flightState = 'hero';
      }, 620);
    };

    const handleFlightScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const threshold = getScrollThreshold();

      if (scrollY > threshold && (flightState === 'hero' || flightState === 'flying-to-hero')) {
        flyToNavbar();
      } else if (
        scrollY <= threshold &&
        (flightState === 'nav' || flightState === 'flying-to-nav')
      ) {
        flyToHero();
      }
    };

    let ticking = false;
    this.addListener(
      window,
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            handleFlightScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    this.addListener(window, 'resize', () => {
      if (flightState === 'nav') {
        navSlot.classList.add('active');
        navAvatar.style.opacity = '1';
        heroAvatar.style.opacity = '0';
        heroAvatar.style.visibility = 'hidden';
        clone.style.display = 'none';
      } else if (flightState === 'hero') {
        navSlot.classList.remove('active');
        heroAvatar.style.opacity = '1';
        heroAvatar.style.visibility = 'visible';
        clone.style.display = 'none';
      }
    });

    this.cleanups.push(() => {
      if (flightTimeout) clearTimeout(flightTimeout);
    });

    handleFlightScroll();
  }
}
