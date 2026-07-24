import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { AuthService } from '../services/auth/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [FaIconComponent],
})
export class HeaderComponent {
  protected isDarkMode = signal(document.body.classList.contains('dark-mode'));
  private router = inject(Router);

  private authService = inject(AuthService);

  protected toggleDarkMode(): void {
    this.isDarkMode.set(document.body.classList.toggle('dark-mode'));
  }
  protected openAccountSettings(): void {
    const userId = this.authService.currentUser()?.userId;
    this.router.navigate(['/edit-profile', userId]);
  }
}
