import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-profile-avatar',
  templateUrl: './profile-avatar.component.html',
  styleUrls: ['./profile-avatar.component.css'],
  imports: [],
})
export class ProfileAvatarComponent {
  protected authService = inject(AuthService);
  protected currentUser = this.authService.currentUser();
  protected firstName = this.currentUser!.firstName;
  protected lastName = this.currentUser!.lastName;
  protected hasProfilePicture = signal(false);
}
