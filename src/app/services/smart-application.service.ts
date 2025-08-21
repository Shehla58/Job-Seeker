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
    
    // Request body for the API
    const requestBody = {
      jobTitle: jobTitle
    };

    console.log('🔍 Request body:', requestBody);
    console.log('🔍 Making real API call...');

    // Make real API call with authentication - this will show in Network tab
    const headers = this.authService.getAuthHeaders();
    
    return this.http.post<SmartApplicationResponse>(url, requestBody, { headers }).pipe(
      tap(response => {
        console.log('✅ Smart Application API response:', response);
        console.log('📊 Smart Application Data Details:');
        console.log('   Job Title:', response.result?.jobTitle);
        console.log('   Cover Letter:', response.result?.coverLetter);
        console.log('   Salary Range:', response.result?.salaryFrom, '-', response.result?.salaryTo);
        console.log('   Timing:', response.result?.timingFrom, '-', response.result?.timingTo);
        console.log('   Industries:', response.result?.smartApplicationIndustries?.map(i => i.name));
        console.log('   Skills:', response.result?.smartApplicationSkills?.map(s => s.name));
        console.log('   Locations:', response.result?.smartApplicationLocations?.map(l => l.name));
        console.log('   Job Types:', response.result?.smartApplicationJobTypes);
        console.log('   Workplace Types:', response.result?.smartApplicationWorkplaceTypes);
        console.log('   Is Active:', response.result?.isActive);
        console.log('   Creation Date:', response.result?.creationDate);
        console.log('   Message:', response.message);
      }),
      catchError(error => {
        console.error('❌ Smart Application API error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error details:', error.error);
        
        // Re-throw the error so it shows in Network tab and UI can handle it
        throw error;
      })
    );
  }

  /**
   * Get Smart Application by ID
   */
  getSmartApplicationById(id: number): Observable<SmartApplicationResponse> {
    const url = `${this.API_BASE_URL}/SmartApplication/${id}`;
    const headers = this.authService.getAuthHeaders();
    
    return this.http.get<SmartApplicationResponse>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Get Smart Application by ID API response:', response);
        console.log('📊 Smart Application Details:');
        console.log('   ID:', response.result?.smartApplicationId);
        console.log('   Job Title:', response.result?.jobTitle);
        console.log('   Cover Letter:', response.result?.coverLetter);
        console.log('   Salary Range:', response.result?.salaryFrom, '-', response.result?.salaryTo);
        console.log('   Timing:', response.result?.timingFrom, '-', response.result?.timingTo);
        console.log('   Industries:', response.result?.smartApplicationIndustries?.map(i => i.name));
        console.log('   Skills:', response.result?.smartApplicationSkills?.map(s => s.name));
        console.log('   Locations:', response.result?.smartApplicationLocations?.map(l => l.name));
        console.log('   Job Types:', response.result?.smartApplicationJobTypes);
        console.log('   Workplace Types:', response.result?.smartApplicationWorkplaceTypes);
        console.log('   Is Active:', response.result?.isActive);
        console.log('   Creation Date:', response.result?.creationDate);
        console.log('   Message:', response.message);
      })
    );
  }

  /**
   * Search Industries
   */
  searchIndustries(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Industry/GetIndustryBySearch?query=${encodeURIComponent(query)}`;
    
    console.log('🔍 Searching industries with query:', query);
    console.log('🔍 URL:', url);
    
    // Get authentication headers with token from localStorage
    const headers = this.authService.getAuthHeaders();
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Industry search response:', response);
        console.log('📊 Industries Data:');
        console.log('   Total Industries:', response.length);
        console.log('   Industry Names:', response.map(industry => industry.name));
        console.log('   Industry IDs:', response.map(industry => industry.id));
        response.forEach((industry, index) => {
          console.log(`   Industry ${index + 1}:`, industry);
        });
      }),
      catchError(error => {
        console.error('❌ Industry search error:', error);
        // Re-throw error to show in Network tab
        throw error;
      })
    );
  }

  /**
   * Search Skills
   */
  searchSkills(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Skills/GetSkillBySearch?query=${encodeURIComponent(query)}`;
    
    console.log('🔍 Searching skills with query:', query);
    console.log('🔍 URL:', url);
    
    // Get authentication headers with token from localStorage
    const headers = this.authService.getAuthHeaders();
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Skills search response:', response);
        console.log('📊 Skills Data:');
        console.log('   Total Skills:', response.length);
        console.log('   Skill Names:', response.map(skill => skill.name));
        console.log('   Skill IDs:', response.map(skill => skill.id));
        response.forEach((skill, index) => {
          console.log(`   Skill ${index + 1}:`, skill);
        });
      }),
      catchError(error => {
        console.error('❌ Skills search error:', error);
        // Re-throw error to show in Network tab
        throw error;
      })
    );
  }

  /**
   * Search Locations
   */
  searchLocations(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Locations/GetLocationsBySearch?query=${encodeURIComponent(query)}`;
    
    console.log('🔍 Searching locations with query:', query);
    console.log('🔍 URL:', url);
    
    // Get authentication headers with token from localStorage
    const headers = this.authService.getAuthHeaders();
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Locations search response:', response);
        console.log('📊 Locations Data:');
        console.log('   Total Locations:', response.length);
        console.log('   Location Names:', response.map(location => location.name));
        console.log('   Location IDs:', response.map(location => location.id));
        response.forEach((location, index) => {
          console.log(`   Location ${index + 1}:`, location);
        });
      }),
      catchError(error => {
        console.error('❌ Locations search error:', error);
        // Re-throw error to show in Network tab
        throw error;
      })
    );
  }

}
