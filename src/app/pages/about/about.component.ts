import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  timeline = [
    { year: '2026', text: 'พัฒนาระบบจัดการหลักสูตรมหาวิทยาลัย (Angular + PHP/MySQL)' },
    { year: '20XX', text: 'ใส่ประสบการณ์หรือโปรเจกต์สำคัญของคุณตรงนี้' },
    { year: '20XX', text: 'ใส่การศึกษา หรือจุดเริ่มต้นสายงานของคุณตรงนี้' },
  ];
}
