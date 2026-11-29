import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';


@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  groups = [
    { title: 'Frontend', items: ['Angular', 'TypeScript', 'Tailwind CSS', 'HTML / CSS'] },
    { title: 'Backend', items: ['PHP', 'MySQL', 'REST API', 'JWT / Role-based access'] },
    { title: 'Tools', items: ['Git', 'VS Code', 'npm'] },
  ];
}
