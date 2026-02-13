import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { MenuList } from './pages/menu-list/menu-list';

export const routes: Routes = [
  {
    path: '',
    component: Main
  },
  {path:
    'menu',
    component: MenuList
  }
];
