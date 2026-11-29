import { Component, DestroyRef, effect, inject, input, signal } from '@angular/core';

@Component({
  selector: 'app-mascot',
  templateUrl: './mascot.component.html',
})
export class MascotComponent {
  progress = input(0);

  moving = signal(false);
  opened = signal(false);
  /** ทิศทางการแกว่ง: 1 = scroll ลง, -1 = scroll ขึ้น */
  dir = signal(1);

  private last = 0;
  private moveTimer?: ReturnType<typeof setTimeout>;

  private isLargeScreen(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches;
  }

  constructor() {
    effect(
      () => {
        const p = this.progress();
        // เฉพาะจอใหญ่ (md ขึ้นไป) เท่านั้นที่ขยับตาม scroll
        if (!this.isLargeScreen()) return;
        if (p === this.last) return;

        this.dir.set(p > this.last ? 1 : -1);
        this.last = p;

        this.moving.set(true);
        clearTimeout(this.moveTimer);
        this.moveTimer = setTimeout(() => this.moving.set(false), 250);
      },
      { allowSignalWrites: true },
    );

    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.moveTimer);
    });
  }

  toggleOpen() {
    this.opened.update((v) => !v);
  }
}