import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-in.html',
  styleUrls: ['./sign-in.scss']
})
export class SignInComponent {
  credentials = {
    email: '',
    password: ''
  };

  isLoading = false;

  constructor(private router: Router) {}

  onSubmit(form: any) {
    if (form?.invalid) {
      // mark as touched to surface errors
      Object.values(form.controls).forEach((c: any) => c.markAsTouched());
      return;
    }
    
    this.isLoading = true;
    // Handle sign in logic
    console.log('Sign in:', this.credentials);
    
    // Simulate loading time with attractive loader
    setTimeout(() => {
      this.isLoading = false;
      // Navigate to dashboard after successful sign in
      this.router.navigate(['/req']);
    }, 2000);
  }
} 