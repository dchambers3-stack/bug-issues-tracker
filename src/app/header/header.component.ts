import { Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [FaIconComponent],
})
export class HeaderComponent {
  protected toggleDarkMode(): void {
    // Implement dark mode toggle logic here
    document.body.classList.toggle('dark-mode');
  }
}
