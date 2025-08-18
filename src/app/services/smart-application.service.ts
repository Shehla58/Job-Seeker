import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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
    
    // Use authenticated headers
    const headers = this.authService.getAuthHeaders();
    
    // You might need to adjust the request body based on your API requirements
    const requestBody = {
      jobTitle: jobTitle
    };

    return this.http.post<SmartApplicationResponse>(url, requestBody, { headers });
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
    
    return this.http.get<SearchResult[]>(url);
  }

  /**
   * Search Skills
   */
  searchSkills(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Skills/GetSkillBySearch?query=${encodeURIComponent(query)}`;
    
    return this.http.get<SearchResult[]>(url);
  }

  /**
   * Search Locations
   */
  searchLocations(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Locations/GetLocationsBySearch?query=${encodeURIComponent(query)}`;
    
    return this.http.get<SearchResult[]>(url);
  }
}
