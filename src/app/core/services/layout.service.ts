import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  private renderer: Renderer2;

  // State
  private isSidebarCollapsed = new BehaviorSubject<boolean>(false);
  private isMobileMenuOpen = new BehaviorSubject<boolean>(false);
  private isDarkMode = new BehaviorSubject<boolean>(false);

  // Observables for Components to subscribe to
  isSidebarCollapsed$ = this.isSidebarCollapsed.asObservable();
  isMobileMenuOpen$ = this.isMobileMenuOpen.asObservable();
  isDarkMode$ = this.isDarkMode.asObservable();

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  toggleSidebar() {
    if (window.innerWidth > 768) {
      // Desktop: Collapse
      const newState = !this.isSidebarCollapsed.value;
      this.isSidebarCollapsed.next(newState);

      // Toggle class on body for global styling effects
      if (newState) {
        this.renderer.addClass(document.body, 'collapsed');
      } else {
        this.renderer.removeClass(document.body, 'collapsed');
      }
    } else {
      // Mobile: Drawer
      this.isMobileMenuOpen.next(!this.isMobileMenuOpen.value);
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.next(false);
  }

  toggleTheme() {
    const newState = !this.isDarkMode.value;
    this.isDarkMode.next(newState);

    if (newState) {
      this.renderer.addClass(document.body, 'dark-mode');
    } else {
      this.renderer.removeClass(document.body, 'dark-mode');
    }
  }
}