import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { EducationComponent } from './components/education/education.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ExploringComponent } from './components/exploring/exploring.component';
import { FloatingControlsComponent } from './components/floating-controls/floating-controls.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderNavComponent } from './components/header-nav/header-nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { ResumeModalComponent } from './components/resume-modal/resume-modal.component';
import { SkillsComponent } from './components/skills/skills.component';
import { WorksComponent } from './components/works/works.component';
import { PortfolioEffectsService } from './services/portfolio-effects.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderNavComponent,
    HeroComponent,
    WorksComponent,
    SkillsComponent,
    AboutComponent,
    ExperienceComponent,
    EducationComponent,
    ExploringComponent,
    ContactComponent,
    FooterComponent,
    ProjectModalComponent,
    ResumeModalComponent,
    FloatingControlsComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly effects = inject(PortfolioEffectsService);

  ngAfterViewInit(): void {
    this.effects.initAll();
  }

  ngOnDestroy(): void {
    this.effects.destroyAll();
  }
}
