import { Component, inject } from '@angular/core';
import { RegistrationModalComponent } from '../registration/registration-modal/registration-modal.component';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.css',
  imports: [RegistrationModalComponent],
})
export class LoginPage {
  private router = inject(Router);
  handleLogin() {
    this.router.navigate(['/dashboard']);
  }
}
