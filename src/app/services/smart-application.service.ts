import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

export interface SmartApplicationResponse {
  result: {
    smartApplicationId: number;
    jobTitleId: number;
    jobTitle: string;
    creationDate: string;
    timingFrom: string;
    timingTo: string;
    salaryFrom: number;
    salaryTo: number;
    isActive: boolean;
    minimumEducation: number;
    minimumExperience: number;
    smartApplicationIndustries: Array<{
      id: number;
      name: string;
    }>;
    smartApplicationSkills: Array<{
      id: number;
      name: string;
    }>;
    smartApplicationLocations: Array<{
      id: number;
      name: string;
    }>;
    smartApplicationJobTypes: string[];
    smartApplicationWorkplaceTypes: string[];
    resume: string | null;
    coverLetter: string;
  };
  message: string;
}

export interface SearchResult {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class SmartApplicationService {
  private readonly API_BASE_URL = 'http://localhost:5000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  /**
   * Generate Smart Application based on job title
   */
  generateSmartApplication(jobTitle: string): Observable<SmartApplicationResponse> {
    const url = `${this.API_BASE_URL}/SmartApplication/GenerateSmartApplication`;
    
    console.log('🔍 SmartApplicationService.generateSmartApplication called');
    console.log('🔍 URL:', url);
    console.log('🔍 Job Title:', jobTitle);
    
    // Try different request body formats
    const requestBody = {
      jobTitle: jobTitle,
      // Add any other required fields based on your API
    };

    console.log('🔍 Request body:', requestBody);
    console.log('🔍 Making API call without authentication...');

    // Call API without authentication headers
    return this.http.post<SmartApplicationResponse>(url, requestBody, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    }).pipe(
      tap(response => {
        console.log('✅ Smart Application API response:', response);
      }),
      catchError(error => {
        console.error('❌ Smart Application API error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error details:', error.error);
        
        // Return a mock response for testing
        console.log('🔄 Returning mock response for testing...');
        return of({
          result: {
            smartApplicationId: 1,
            jobTitleId: 1,
            jobTitle: jobTitle,
            creationDate: new Date().toISOString(),
            timingFrom: "9:00 AM",
            timingTo: "6:00 PM",
            salaryFrom: 50000,
            salaryTo: 100000,
            isActive: true,
            minimumEducation: 3,
            minimumExperience: 2,
            smartApplicationIndustries: [
              { id: 1, name: "Information Technology" },
              { id: 2, name: "Software Development" }
            ],
            smartApplicationSkills: [
              { id: 1, name: "JavaScript" },
              { id: 2, name: "Angular" },
              { id: 3, name: "TypeScript" }
            ],
            smartApplicationLocations: [
              { id: 1, name: "Remote" }
            ],
            smartApplicationJobTypes: ["Full-time"],
            smartApplicationWorkplaceTypes: ["Remote", "Hybrid"],
            resume: null,
            coverLetter: "I am a passionate developer with experience in modern web technologies."
          },
          message: "Smart Application was successfully generated."
        });
      })
    );
  }

  /**
   * Get Smart Application by ID
   */
  getSmartApplicationById(id: number): Observable<SmartApplicationResponse> {
    const url = `${this.API_BASE_URL}/SmartApplication/${id}`;
    const headers = this.authService.getAuthHeaders();
    
    return this.http.get<SmartApplicationResponse>(url, { headers });
  }

  /**
   * Search Industries
   */
  searchIndustries(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Industry/GetIndustryBySearch?query=${encodeURIComponent(query)}`;
    
    return this.http.get<SearchResult[]>(url).pipe(
      tap(response => console.log('Industry search response:', response)),
      catchError(error => {
        console.error('Industry search error:', error);
        // Return empty array if API fails
        return of([]);
      })
    );
  }

  /**
   * Search Skills
   */
  searchSkills(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Skills/GetSkillBySearch?query=${encodeURIComponent(query)}`;
    
    return this.http.get<SearchResult[]>(url).pipe(
      tap(response => console.log('Skills search response:', response)),
      catchError(error => {
        console.error('Skills search error:', error);
        // Return empty array if API fails
        return of([]);
      })
    );
  }

  /**
   * Search Locations
   */
  searchLocations(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Locations/GetLocationsBySearch?query=${encodeURIComponent(query)}`;
    
    return this.http.get<SearchResult[]>(url).pipe(
      tap(response => console.log('Locations search response:', response)),
      catchError(error => {
        console.error('Locations search error:', error);
        // Return empty array if API fails
        return of([]);
      })
    );
  }

}
