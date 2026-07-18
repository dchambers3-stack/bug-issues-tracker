import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration-modal',
  templateUrl: './registration-modal.component.html',
  styleUrls: ['./registration-modal.component.css'],
  imports: [FaIconComponent, ReactiveFormsModule],
})
export class RegistrationModalComponent {
  private userService = inject(UserService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  registrationForm = this.fb.group({
    username: [null, Validators.required],
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.minLength(8)]],
  });

  protected async registerUser() {
    try {
      await this.userService.registerUser(
        this.registrationForm.controls.email.value ?? '',
        this.registrationForm.controls.username.value ?? '',
        this.registrationForm.controls.password.value ?? '',
      );
    } catch (error) {
      console.error('Registration failed', error);
    } finally {
      this.registrationForm.reset();
      alert('Registration successful!');
      this.router.navigate(['/']);
    }
  }
}
