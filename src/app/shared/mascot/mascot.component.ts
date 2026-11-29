import { Component, DestroyRef, effect, inject, input, signal } from '@angular/core';

@Component({
  selector: 'app-mascot',
  templateUrl: './mascot.component.html',
})
export class MascotComponent {
  progress = input(0);

  moving = signal(false);
  spinning = signal(false);
  bubble = signal('');
  /** ทิศทางการแกว่ง: 1 = scroll ลง, -1 = scroll ขึ้น */
  dir = signal(1);

  private last = 0;
  private msgIndex = 0;
  private moveTimer?: ReturnType<typeof setTimeout>;
  private spinTimer?: ReturnType<typeof setTimeout>;
  private bubbleTimer?: ReturnType<typeof setTimeout>;

  private readonly messages = [
    'สวัสดีครับ! 👋',
    'บัตรผ่านเข้าชมผลงานครับ 🎫',
    'เลื่อนลงไปดูผลงานสิ',
    'อย่าดึงแรงนะ สายจะขาด 😵',
    'ติดต่อได้ท้ายหน้านะ',
  ];

  constructor() {
    effect(
      () => {
        const p = this.progress();
        if (p === this.last) return;

        this.dir.set(p > this.last ? 1 : -1);
        this.last = p;

        this.moving.set(true);
        clearTimeout(this.moveTimer);
        this.moveTimer = setTimeout(() => this.moving.set(false), 250);
      },
      { allowSignalWrites: true }, // จำเป็นสำหรับ Angular 17-18 (v19+ ใส่หรือไม่ใส่ก็ได้)
    );

    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.moveTimer);
      clearTimeout(this.spinTimer);
      clearTimeout(this.bubbleTimer);
    });
  }

  poke() {
    // กันกดซ้ำระหว่างหมุน ไม่ให้แอนิเมชันกระตุก
    if (!this.spinning()) {
      this.spinning.set(true);
      this.spinTimer = setTimeout(() => this.spinning.set(false), 800);
    }

    // รีเซ็ต timer ของ bubble ทุกครั้ง ข้อความใหม่จะไม่โดนตัดก่อนเวลา
    this.bubble.set(this.messages[this.msgIndex++ % this.messages.length]);
    clearTimeout(this.bubbleTimer);
    this.bubbleTimer = setTimeout(() => this.bubble.set(''), 2500);
  }
}