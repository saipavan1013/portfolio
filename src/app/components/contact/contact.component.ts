import { Component, OnDestroy, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  styles: [':host { display: contents; }'],
  template: `
    <section class="section section-contact" id="contact">
      <div class="container">

        <div class="contact-banner interactive-card" data-reveal="scale-up">
          <div class="section-badge">
            <span class="orange-square">■</span>
            <span>GET IN TOUCH</span>
          </div>

          <h2 class="contact-headline">
            HAVE A ROLE OR PROJECT IN MIND?<br />
            LET'S TALK.
          </h2>

          <p class="contact-sub">
            Whether you are hiring for an Associate / Mid-level .NET Software Engineer position, need high-throughput Web API design, or want to review code, I look forward to speaking with you.
          </p>

          <!-- Copyable Email Bar -->
          <div class="email-copy-bar">
            <span class="email-label">DIRECT EMAIL:</span>
            <span class="email-val" id="email-address">saipavan7536@gmail.com</span>
            <button type="button" class="btn-copy-email magnetic-btn" (click)="state.copyEmailToClipboard('saipavan7536@gmail.com')" title="Copy email address" aria-label="Copy Email">
              <span id="copy-btn-text">{{ state.copyBtnText() }}</span>
            </button>
          </div>

          <!-- Social and Resume Pills -->
          <div class="contact-social-pills">
            <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" class="social-pill magnetic-btn">
              <span>LINKEDIN &nearr;</span>
            </a>
            <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" class="social-pill magnetic-btn">
              <span>GITHUB &nearr;</span>
            </a>
            <button type="button" (click)="state.openResumeModal()" class="social-pill magnetic-btn">
              <span>VIEW RESUME &nearr;</span>
            </button>
          </div>

          <!-- Professional Contact Form with Validation -->
          <div class="contact-form-wrap">
            <form id="portfolio-contact-form" class="portix-form" (ngSubmit)="onSubmit($event)" novalidate>

              <div class="form-row">
                <div class="form-group">
                  <label for="contact-name" class="form-label">YOUR FULL NAME <span class="req">*</span></label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    required
                    autocomplete="name"
                    [(ngModel)]="name"
                    (input)="clearNameError()"
                    [class.invalid]="!!nameError()"
                  />
                  <span class="field-error-msg" id="name-error" [class.visible]="!!nameError()">{{ nameError() }}</span>
                </div>

                <div class="form-group">
                  <label for="contact-email" class="form-label">YOUR EMAIL ADDRESS <span class="req">*</span></label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="e.g. alex@company.com"
                    required
                    autocomplete="email"
                    [(ngModel)]="email"
                    (input)="clearEmailError()"
                    [class.invalid]="!!emailError()"
                  />
                  <span class="field-error-msg" id="email-error" [class.visible]="!!emailError()">{{ emailError() }}</span>
                </div>
              </div>

              <div class="form-group">
                <label for="contact-subject" class="form-label">SUBJECT</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="e.g. .NET Software Engineer Role / Project Inquiry"
                  [(ngModel)]="subject"
                />
              </div>

              <div class="form-group">
                <label for="contact-message" class="form-label">MESSAGE <span class="req">*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Share project details, job scope, or scheduling dates..."
                  required
                  [(ngModel)]="message"
                  (input)="clearMessageError()"
                  [class.invalid]="!!messageError()"
                ></textarea>
                <span class="field-error-msg" id="message-error" [class.visible]="!!messageError()">{{ messageError() }}</span>
              </div>

              <div class="form-submit-row">
                <button type="submit" class="btn-submit magnetic-btn" id="form-submit-btn" [disabled]="submitting()">
                  @if (submitting()) {
                    <span>SENDING...</span>
                  } @else {
                    <span>SEND MESSAGE</span>
                    <span class="arrow">&rarr;</span>
                  }
                </button>
                <span class="form-note">Guaranteed response within 24 business hours.</span>
              </div>

              <!-- Form Response Feedback Message -->
              @if (feedbackVisible()) {
                <div id="form-feedback" class="form-feedback success" style="display: block;" role="status">
                  <strong>Thank you, {{ submittedName() }}!</strong> Your message has been received.<br />
                  <span style="font-size: 0.8rem; color: #bbf7d0; display: inline-block; margin-top: 4px;">
                    (Client demo mode: To hook up live email delivery via Formspree or EmailJS, see the instructions in README.md).
                  </span>
                </div>
              } @else {
                <div id="form-feedback" class="form-feedback" style="display: none;" role="status"></div>
              }
            </form>
          </div>

        </div>

      </div>
    </section>
  `,
})
export class ContactComponent implements OnDestroy {
  readonly state = inject(PortfolioStateService);

  name = '';
  email = '';
  subject = '';
  message = '';

  readonly nameError = signal<string>('');
  readonly emailError = signal<string>('');
  readonly messageError = signal<string>('');
  readonly submitting = signal<boolean>(false);
  readonly feedbackVisible = signal<boolean>(false);
  readonly submittedName = signal<string>('');

  private submitTimer: ReturnType<typeof setTimeout> | null = null;
  private hideFeedbackTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.submitTimer) clearTimeout(this.submitTimer);
    if (this.hideFeedbackTimer) clearTimeout(this.hideFeedbackTimer);
  }

  clearNameError(): void {
    if (this.nameError()) this.nameError.set('');
  }

  clearEmailError(): void {
    if (this.emailError()) this.emailError.set('');
  }

  clearMessageError(): void {
    if (this.messageError()) this.messageError.set('');
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    let isValid = true;
    const nameVal = this.name.trim();
    const emailVal = this.email.trim();
    const messageVal = this.message.trim();

    if (!nameVal || nameVal.length < 2) {
      this.nameError.set('Please enter your name (at least 2 characters).');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      this.emailError.set('Please enter a valid email address (e.g. name@company.com).');
      isValid = false;
    }

    if (!messageVal || messageVal.length < 10) {
      this.messageError.set('Please share a message with at least 10 characters.');
      isValid = false;
    }

    if (!isValid) return;

    this.submitting.set(true);

    if (this.submitTimer) clearTimeout(this.submitTimer);
    this.submitTimer = setTimeout(() => {
      this.submitting.set(false);
      this.submittedName.set(nameVal);
      this.name = '';
      this.email = '';
      this.subject = '';
      this.message = '';
      this.feedbackVisible.set(true);
      this.state.showToast('Message received in demo mode!');

      if (this.hideFeedbackTimer) clearTimeout(this.hideFeedbackTimer);
      this.hideFeedbackTimer = setTimeout(() => {
        this.feedbackVisible.set(false);
      }, 8000);
    }, 900);
  }
}
