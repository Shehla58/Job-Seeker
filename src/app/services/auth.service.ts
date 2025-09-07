import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface LoginResponse {
  token: string;
  user?: {
    email: string;
    fullName?: string;
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'authToken';
  private readonly USER_EMAIL_KEY = 'userEmail';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Login user and store token
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    console.log('🔍 AuthService.login called with credentials:', credentials);
    
    // Try different possible request formats
    const requestBody = {
      email: credentials.email,
      password: credentials.password,
      username: credentials.email, // Some APIs use username instead of email
      userName: credentials.email  // Alternative casing
    };
    
    console.log('🔍 Request body:', requestBody);
    
    return this.http.post<LoginResponse>('http://localhost:5000/api/Account/login', requestBody, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    }).pipe(
      tap(response => {
        console.log('🔍 AuthService.login tap operator called');
        console.log('🔍 Response in tap:', response);
        console.log('🔍 Response token:', response.token);
        
        if (response && response.token) {
          console.log('🔍 Storing token in AuthService...');
          this.storeToken(response.token);
          this.storeUserEmail(credentials.email);
          this.isAuthenticatedSubject.next(true);
          console.log('✅ User logged in successfully in AuthService');
        } else {
          console.error('❌ No token in response or response is invalid');
        }
      })
    );
  }

  /**
   * Logout user and clear stored data
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_EMAIL_KEY);
    this.isAuthenticatedSubject.next(false);
    console.log('User logged out');
  }

  /**
   * Get stored authentication token
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get stored user email
   */
  getUserEmail(): string | null {
    return localStorage.getItem(this.USER_EMAIL_KEY);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const hasToken = this.hasToken();
    console.log('🔍 AuthService.isAuthenticated() called, hasToken:', hasToken);
    
    // Update the BehaviorSubject to match current state
    if (hasToken !== this.isAuthenticatedSubject.value) {
      this.isAuthenticatedSubject.next(hasToken);
    }
    
    return hasToken;
  }

  /**
   * Get HTTP headers with authentication token
   */
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    console.log('🔍 getAuthHeaders called, token:', token);
    console.log('🔍 Token exists:', !!token);
    console.log('🔍 Token length:', token?.length);
    
    if (!token) {
      console.error('❌ No authentication token found');
      throw new Error('No authentication token found');
    }
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    
    console.log('🔍 Headers created:', headers);
    return headers;
  }

  /**
   * Store authentication token
   */
  private storeToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    console.log('🔍 Token stored successfully:', !!token);
    console.log('🔍 Token value:', token);
  }

  /**
   * Manually set token for testing (public method)
   */
  public setToken(token: string): void {
    this.storeToken(token);
    this.isAuthenticatedSubject.next(true);
    console.log('✅ Token set manually for testing');
  }

  /**
   * Store user email
   */
  private storeUserEmail(email: string): void {
    localStorage.setItem(this.USER_EMAIL_KEY, email);
  }

  /**
   * Check if token exists in localStorage
   */
  private hasToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    console.log('🔍 AuthService.hasToken() called, token exists:', !!token);
    return !!token;
  }
}


