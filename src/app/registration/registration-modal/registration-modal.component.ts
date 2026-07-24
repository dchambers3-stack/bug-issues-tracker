import { Component, effect, inject, input, output, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { FormFieldComponent } from '../../shared/form-field/form-field.component';

@Component({
  selector: 'app-registration-modal',
  templateUrl: './registration-modal.component.html',
  styleUrls: ['./registration-modal.component.css'],
  imports: [FaIconComponent, ReactiveFormsModule, FormFieldComponent],
})
export class RegistrationModalComponent {
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  isLoggingIn = input(false);
  registered = output<boolean>();
  loggedIn = output<boolean>();

  protected errorMessage = signal<string | null>(null);

  registrationForm = this.fb.group({
    firstName: [null, Validators.required],
    lastName: [null, Validators.required],
    username: [null, Validators.required],
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.minLength(8)]],
  });
  loginForm = this.fb.group({
    usernameOrEmail: [null],
    password: [null, [Validators.required, Validators.minLength(8)]],
  });

  protected async registerUser() {
    this.errorMessage.set(null);
    try {
      await this.userService.registerUser(
        this.registrationForm.controls.firstName.value ?? '',
        this.registrationForm.controls.lastName.value ?? '',
        this.registrationForm.controls.email.value ?? '',
        this.registrationForm.controls.username.value ?? '',
        this.registrationForm.controls.password.value ?? '',
      );
      alert('Registration successful!');
      this.registered.emit(true);
    } catch (error) {
      console.error('Registration failed', error);
      if (error instanceof HttpErrorResponse) {
        const message = error.error?.title ?? error.message;
        this.errorMessage.set(message.split(', ').join(' '));
      } else {
        this.errorMessage.set((error as Error).message);
      }
    } finally {
      this.registrationForm.reset();
    }
  }

  protected async login() {
    // Implement login logic here
    try {
      const result = await this.userService.loginUser(
        this.loginForm.controls.usernameOrEmail.value ?? '',
        this.loginForm.controls.password.value ?? '',
      );
      alert('Login successful!');
      const token = result;
      this.authService.setToken(token);
      this.loggedIn.emit(true);
    } catch (error) {
      console.error('Login failed', error);
      if (error instanceof HttpErrorResponse) {
        const message = error.error?.title ?? error.message;
        this.errorMessage.set(message.split(', ').join(' '));
      } else {
        this.errorMessage.set((error as Error).message);
      }
    } finally {
      this.loginForm.reset();
    }
  }
}
