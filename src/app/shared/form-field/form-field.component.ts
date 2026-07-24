import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.component.html',
  styleUrls: ['./form-field.component.css'],
  imports: [ReactiveFormsModule],
})
export class FormFieldComponent {
  label = input.required<string>();
  type = input<string>('text');
  control = input.required<FormControl>();
  helperText = input<string>();
}
