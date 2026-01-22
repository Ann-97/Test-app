import { Routes } from '@angular/router';
import { Page1 } from './pages/page-1/page-1';
import { Page2 } from './pages/page-2/page-2';
import { Page3 } from './pages/page-3/page-3';
import { Page4 } from './pages/page-4/page-4';

export const routes: Routes = [
    { path: 'page1', component: Page1 },
  { path: 'page2', component: Page2 },
  { path: 'page3', component: Page3 },
  { path: 'page4', component: Page4 },   
    { path: '', redirectTo: 'page1', pathMatch: 'full' }
];
