import { Component, HostListener, signal } from '@angular/core';
import { scrollToSection } from '../../../shared/scroll';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  open = signal(false);
  active = signal('home');

  links = [
    { label: 'Home', id: 'home' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  activeCls = 'bg-[#f0efdc] text-[#111111]';
  idleCls = 'hover:bg-[#f0efdc]/15';

  toggle() {
    this.open.update((v) => !v);
  }

  close() {
    this.open.set(false);
  }

  go(event: Event, id: string) {
    scrollToSection(id, event);
    this.close();
  }

  @HostListener('window:scroll')
  spy() {
    const line = window.innerHeight * 0.4;
    let current = this.links[0].id;
    for (const l of this.links) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= line) current = l.id;
    }
    this.active.set(current);
  }
}