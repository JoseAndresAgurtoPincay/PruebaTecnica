import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isSmallScreen = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    this.isSmallScreen = window.innerWidth < 768;
  }

  closeIfMobile() {
    const drawer = document.querySelector('mat-sidenav') as any;
    if (drawer && this.isSmallScreen) drawer.close();
  }

  logout() {
    alert('Sesión cerrada');
    this.router.navigate(['/login']);
  }
}
