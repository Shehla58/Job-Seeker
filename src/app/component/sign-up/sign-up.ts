import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserService } from '../../services/user.service';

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
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router, private http: HttpClient, private userService: UserService) {}

  onSubmit(form: any) {
    if (form?.invalid || this.model.password !== this.model.confirmPassword) {
      Object.values(form.controls || {}).forEach((c: any) => c?.markAsTouched?.());
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    console.log('Sign up data:', this.model);
    
    // Prepare the data for API call
    const registerData = {
      fullName: this.model.fullName,
      email: this.model.email,
      password: this.model.password,
      confirmPassword: this.model.confirmPassword
    };

    // API call to register user
    this.http.post('http://localhost:5000/api/Account/register', registerData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    }).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        this.isLoading = false;
        this.successMessage = 'Registration successful! Redirecting...';
        
        // Store username in service
        this.userService.setUsername(this.model.fullName);
        // Navigate after a short delay to show success message
        setTimeout(() => {
          this.router.navigate(['/req']);
        }, 1500);
      },
      error: (error) => {
        console.error('Registration failed:', error);
        this.isLoading = false;
        
        // Handle different types of errors
        if (error.error && error.error.errors) {
          this.errorMessage = error.error.errors;
        } else if (error.status === 500) {
          this.errorMessage = 'Registration failed. Please try again.';
        } else if (error.status === 400) {
          this.errorMessage = 'Invalid registration data. Please check your information.';
        } else {
          this.errorMessage = 'Registration failed. Please try again later.';
        }
      }
    });
  }
}