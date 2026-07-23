import { Component, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [FaIconComponent],
})
export class HeaderComponent {
  protected isDarkMode = signal(document.body.classList.contains('dark-mode'));

  protected toggleDarkMode(): void {
    this.isDarkMode.set(document.body.classList.toggle('dark-mode'));
  }
}
