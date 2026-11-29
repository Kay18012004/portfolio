import { Component } from '@angular/core';
import { scrollToSection } from '../../shared/scroll';
import { RevealDirective } from '../../shared/reveal.directive';
import { ProjectsComponent } from '../projects/projects.component';
import { SkillsComponent } from '../skills/skills.component';
import { AboutComponent } from '../about/about.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  imports: [RevealDirective, ProjectsComponent, SkillsComponent, AboutComponent, ContactComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  go(event: Event, id: string) {
    scrollToSection(id, event);
  }
}