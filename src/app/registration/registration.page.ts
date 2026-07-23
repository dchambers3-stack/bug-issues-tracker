import { Component, inject } from '@angular/core';
import { RegistrationModalComponent } from './registration-modal/registration-modal.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.page.html',
  styleUrls: ['./registration.page.css'],
  imports: [RegistrationModalComponent],
})
export class RegistrationPage {
  private router = inject(Router);

  handleRegistration() {
    this.router.navigate(['/login']);
  }
}
