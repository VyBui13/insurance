import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { THEME, MENU_ITEMS } from '../../../core/constants/layout.constants';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="flex flex-col h-full bg-slate-900 text-slate-300 shadow-xl">
      <!-- Logo Section -->
      <div class="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <i class="pi pi-shield text-white text-lg"></i>
        </div>
        <span class="text-white font-bold text-xl tracking-tight">SafeGuard</span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto py-4 px-3">
        <ul class="space-y-1">
          <li *ngFor="let item of menuItems">
            <a [href]="item.route" 
               class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group hover:bg-slate-800 hover:text-white">
              <i [class]="item.icon + ' mr-3 text-lg group-hover:text-indigo-400'"></i>
              <span class="font-medium">{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>

      <!-- User Profile Section -->
      <div class="p-4 border-t border-slate-800 bg-slate-900/50">
        <div class="flex items-center p-2 rounded-xl bg-slate-800/50">
          <div class="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold mr-3 shadow-inner">
            AD
          </div>
          <div class="flex-1 overflow-hidden">
            <p class="text-sm font-semibold text-white truncate">Admin User</p>
            <p class="text-xs text-slate-500 truncate">admin@insurance.com</p>
          </div>
          <button class="p-1.5 hover:bg-slate-700 rounded-lg transition-colors">
            <i class="pi pi-sign-out text-sm"></i>
          </button>
        </div>
      </div>
    </aside>
  `,
  styles: ``,
})
export class Sidebar {
  protected readonly menuItems = MENU_ITEMS;
  protected readonly theme = THEME;
}
