import { Component } from '@angular/core';

import { THEME } from '../../../core/constants/layout.constants';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  template: `
    <header class="bg-white px-6 border-b border-slate-200 h-[70px] flex items-center justify-between shadow-sm">
      <div class="flex items-center flex-1">
        <div class="relative w-96 group">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <i class="pi pi-search"></i>
          </span>
          <input type="text" 
                 placeholder="Search records, claims or customers..." 
                 class="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-sm transition-all shadow-inner">
        </div>
      </div>

      <div class="flex items-center space-x-4">
        <button class="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <i class="pi pi-bell text-xl"></i>
          <span class="absolute top-2 right-2 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        <button class="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <i class="pi pi-question-circle text-xl"></i>
        </button>
        <div class="h-8 w-[1px] bg-slate-200 mx-2"></div>
        <div class="flex items-center space-x-2 px-2 py-1 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
          <span class="text-sm font-medium text-slate-700">English</span>
          <i class="pi pi-chevron-down text-xs text-slate-400"></i>
        </div>
      </div>
    </header>
  `,
  styles: ``,
})
export class Header {
  protected readonly theme = THEME;
}
