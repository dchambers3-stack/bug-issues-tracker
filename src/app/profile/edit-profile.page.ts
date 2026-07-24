import { Component, effect, inject, resource } from '@angular/core';
import { ProfileAvatarComponent } from '../core/profile-avatar/profile-avatar.component';
import { FormFieldComponent } from '../shared/form-field/form-field.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth/auth.service';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.page.html',
  styleUrls: ['./edit-profile.page.css'],
  imports: [ProfileAvatarComponent, FormFieldComponent, FaIconComponent, ReactiveFormsModule],
})
export class EditProfilePage {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private currentUserId = this.authService.currentUser()?.userId;
  protected editProfileForm = this.fb.group({
    username: [''],
    email: [''],
    password: [''],
    currentPassword: [''],
    confirmNewPassword: [''],
  });
  protected profileInfo = resource({
    params: () => this.currentUserId,
    loader: ({ params }) => this.userService.getProfileInfo(params!),
  });
  constructor() {
    effect(() => {
      const info = this.profileInfo.value();
      this.editProfileForm.patchValue({
        username: info?.username ?? '',
        email: info?.email ?? '',
        password: '',
        currentPassword: '',
        confirmNewPassword: '',
      });
    });
  }

  protected updateProfile(): void {
    try {
      if (!this.currentUserId) {
        return;
      }
      this.userService.updateProfile(this.currentUserId, {
        username: this.editProfileForm.controls.username.value ?? '',
        email: this.editProfileForm.controls.email.value ?? '',
        password: this.editProfileForm.controls.password.value ?? '',
      });
      alert('Profile updated successfully');
      this.router.navigate(['/dashboard']);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  }
  protected passwordsMatch(): boolean {
    return (
      this.editProfileForm.controls.password.value ===
      this.editProfileForm.controls.confirmNewPassword.value
    );
  }

  protected cancelUpdate(): void {
    // Implement the logic to handle cancel action here
    console.log('Update canceled');
    this.router.navigate(['/dashboard']); // Navigate back to the profile page
  }
}
