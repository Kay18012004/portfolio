import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface Project {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  link?: string;
  repo?: string;
}

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'ระบบจัดการหลักสูตรมหาวิทยาลัย',
      description:
        'เว็บแอปสำหรับบริหารจัดการหลักสูตรของมหาวิทยาลัยไทย แยกเป็น 2 แอป คือฝั่งนักศึกษา และฝั่งอาจารย์/ผู้ดูแลระบบ',
      highlights: [
        'แยกสิทธิ์การเข้าถึงตามบทบาทด้วย JWT และ PHP endpoints',
        'จัดการสาขาและโครงสร้างหลักสูตรจากข้อมูลแบบไดนามิก',
        'ปรับขนาดตัวอักษรได้ รองรับการใช้งานบน iPad และเดสก์ท็อป',
      ],
      tags: ['Angular', 'PHP', 'MySQL', 'JWT'],
    },
    {
      title: 'Portfolio Website',
      description: 'เว็บพอร์ตโฟลิโอหน้าเดียวที่คุณกำลังดูอยู่ ทำ animation ตอนเลื่อนหน้า มีมาสคอตห้อยเส้นใยลงมาตามการ scroll',
      highlights: ['Angular 21 พร้อม SSR', 'ออกแบบด้วย Tailwind CSS', 'Scroll reveal และ parallax'],
      tags: ['Angular', 'Tailwind CSS', 'TypeScript'],
    },
    {
      title: 'โปรเจกต์ถัดไป',
      description: 'ใส่ชื่อและคำอธิบายโปรเจกต์ของคุณตรงนี้ได้เลย',
      highlights: ['จุดเด่นที่ 1', 'จุดเด่นที่ 2'],
      tags: ['Tag'],
      link: '#',
    },
  ];
}
