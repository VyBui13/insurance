import { Component } from '@angular/core';

import { THEME } from '../../../core/constants/layout.constants';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="bg-white px-6 border-t border-slate-200 text-xs font-medium text-slate-500 h-[45px] flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <span>&copy; 2026 SafeGuard Insurance. All rights reserved.</span>
        <a href="#" class="hover:text-indigo-600 transition-colors">Privacy Policy</a>
        <a href="#" class="hover:text-indigo-600 transition-colors">Terms of Service</a>
      </div>
      <div class="flex items-center">
        <span class="flex items-center">
          <span class="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
          System Status: Operational
        </span>
      </div>
    </footer>
  `,
  styles: ``,
})
export class Footer {
  protected readonly theme = THEME;
}
