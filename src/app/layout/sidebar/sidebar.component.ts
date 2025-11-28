import { Component, OnInit } from '@angular/core';
import { LayoutService } from 'src/app/core/services/layout.service';


@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  isMobileOpen = false;
  openMenuId: string | null = null; // Strict Accordion

  constructor(public layoutService: LayoutService) { }

  ngOnInit() {
    this.layoutService.isMobileMenuOpen$.subscribe(val => this.isMobileOpen = val);
  }

  toggleSubmenu(id: string) {
    // If sidebar is collapsed, expand it first
    if (document.body.classList.contains('collapsed')) {
      this.layoutService.toggleSidebar();
    }
    // Toggle logic: if clicking open menu, close it. Else open new.
    this.openMenuId = this.openMenuId === id ? null : id;
  }


  closeSubmenus(event: any) {

    if (window.innerWidth < 768) {
      this.layoutService.closeMobileMenu();
    }
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.submenu-item').forEach(el => el.classList.remove('active'));

    const clickedElement = event.currentTarget;
    clickedElement.classList.add("active");
  }
}