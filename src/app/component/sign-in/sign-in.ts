import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, LoginRequest } from '../../services/auth.service';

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
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router, private authService: AuthService) {}

  onSubmit(form: any) {
    if (form?.invalid) {
      // mark as touched to surface errors
      Object.values(form.controls).forEach((c: any) => c.markAsTouched());
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    console.log('Sign in data:', this.credentials);
    
    // Prepare login data
    const loginData: LoginRequest = {
      email: this.credentials.email,
      password: this.credentials.password
    };

    // Use AuthService to login
    this.authService.login(loginData).subscribe({
      next: (response) => {
        console.log('✅ Login successful:', response);
        console.log('✅ Response type:', typeof response);
        console.log('✅ Response keys:', Object.keys(response));
        console.log('✅ Token from response:', response.token);
        console.log('✅ Token type:', typeof response.token);
        
        // Manually store token if AuthService didn't do it
        if (response.token) {
          console.log('🔧 Manually storing token...');
          localStorage.setItem('authToken', response.token);
          console.log('🔧 Token manually stored');
        }
        
        console.log('✅ Token stored in localStorage:', this.authService.getToken());
        console.log('✅ Manual localStorage check:', localStorage.getItem('authToken'));
        console.log('✅ AuthService.isAuthenticated():', this.authService.isAuthenticated());
        
        this.successMessage = 'Login successful! Redirecting...';
        this.isLoading = false;
        
        // Navigate after a short delay to show success message
        setTimeout(() => {
          console.log('🔄 Navigating to /req...');
          this.router.navigate(['/req']);
        }, 1500);
      },
      error: (error) => {
        console.error('❌ Login failed:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error details:', error.error);
        this.isLoading = false;
        
        // Handle different types of errors
        if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else if (error.status === 401) {
          this.errorMessage = 'Invalid username or password.';
        } else if (error.status === 400) {
          this.errorMessage = 'Invalid login data. Please check your information.';
        } else if (error.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }
      }
    });
  }
} 