import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, Sidebar],
  template: `
    <div class="grid grid-cols-[280px_1fr] grid-rows-[auto_1fr_auto] h-screen w-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      <!-- Sidebar -->
      <div class="col-start-1 row-start-1 row-span-3 z-20">
        <app-sidebar></app-sidebar>
      </div>

      <!-- Header -->
      <div class="col-start-2 row-start-1 z-10">
        <app-header></app-header>
      </div>

      <!-- Main Content Area -->
      <main class="col-start-2 row-start-2 overflow-y-auto p-8 custom-scrollbar">
        <div class="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
          <router-outlet></router-outlet>
        </div>
      </main>

      <!-- Footer -->
      <div class="col-start-2 row-start-3 z-10">
        <app-footer></app-footer>
      </div>
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }
  `],
})
export class MainLayout {}
