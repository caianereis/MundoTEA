import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  menuAberto = false;

  constructor(public AuthService: AuthService) {}

  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  logout() {
    this.AuthService.logout();
  }
}

