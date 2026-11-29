import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly email = 'kaolopjaiyen@email.com'; 

  name = signal('');
  from = signal('');
  message = signal('');

  socials = [
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'LinkedIn', url: 'https://linkedin.com/' },
    { label: 'Facebook', url: 'https://facebook.com/' },
  ];

  send() {
    const subject = encodeURIComponent(`ติดต่อจาก ${this.name()}`);
    const body = encodeURIComponent(`${this.message()}\n\nตอบกลับที่: ${this.from()}`);
    window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
  }
}
