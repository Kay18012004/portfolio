import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { MascotComponent } from '../../../shared/mascot/mascot.component';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, HeaderComponent, MascotComponent],
  templateUrl: './main-layout.component.html',
})
export class MainLayoutComponent {
  progress = signal(0);

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, y / max) : 0);
    document.documentElement.style.setProperty('--sy', String(y));
  }
}