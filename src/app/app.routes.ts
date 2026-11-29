import { Routes } from '@angular/router';
import { MainLayoutComponent } from './pages/layout/main-layout/main-layout.component';

export const routes: Routes = [
  { path: '', component: MainLayoutComponent, children: [
    {
      path: '', loadComponent: () => import('./pages/home/home.component').then((c) => c.HomeComponent),
    },
    {
      path: 'projects', loadComponent: () => import('./pages/projects/projects.component').then((c) => c.ProjectsComponent),
    },
    {
      path: 'skills', loadComponent: () => import('./pages/skills/skills.component').then((c) => c.SkillsComponent),
    },
    {
      path: 'about', loadComponent: () => import('./pages/about/about.component').then((c) => c.AboutComponent),
    },
    {
      path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then((c) => c.ContactComponent),
    },
  ]},
  
];
