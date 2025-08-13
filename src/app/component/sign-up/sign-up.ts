import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-up.html',
  styleUrls: ['./sign-up.scss']
})
export class SignUpComponent {
  model = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  isLoading = false;

  constructor(private router: Router) {}

  onSubmit(form: any) {
    if (form?.invalid || this.model.password !== this.model.confirmPassword) {
      Object.values(form.controls || {}).forEach((c: any) => c?.markAsTouched?.());
      return;
    }
    
    this.isLoading = true;
    console.log('Sign up:', this.model);
    
    // Simulate loading time with attractive loader
    setTimeout(() => {
      this.isLoading = false;
      this.router.navigate(['/req']);
    }, 2000);
  }
}