import { Component } from '@angular/core';
import { RegistrationModalComponent } from './registration-modal/registration-modal.component';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.page.html',
  styleUrls: ['./registration.page.css'],
  imports: [RegistrationModalComponent],
})
export class RegistrationPage {}
