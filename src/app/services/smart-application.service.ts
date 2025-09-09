
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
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
  // Industry specific fields
  industryId?: number;
  industryName?: string;
  smartApplicationIndustries?: any;
  companies?: any;
  // Skills specific fields
  skillsId?: number;
  skillName?: string;
  // Location specific fields
  locationId?: number;
  city?: string;
  country?: string;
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
    // Try different possible endpoints
    const possibleUrls = [
      `${this.API_BASE_URL}/SmartApplication/GenerateSmartApplication`,
      `${this.API_BASE_URL}/SmartApplication/Create`,
      `${this.API_BASE_URL}/SmartApplication/Generate`,
      `${this.API_BASE_URL}/SmartApplication`,
      `${this.API_BASE_URL}/GenerateSmartApplication`
    ];
    
    const url = possibleUrls[0]; // Use first URL
    console.log('🔍 Smart Application API - Trying URL:', url);
    console.log('🔍 Smart Application API - Alternative URLs:', possibleUrls.slice(1));
    
    // Always try to get authenticated headers first
    let headers;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('✅ Smart Application API - Using authenticated headers');
      console.log('🔑 Smart Application API - Authorization header:', headers.get('Authorization'));
    } catch (error) {
      console.log('⚠️ Smart Application API - No auth token, using basic headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    // Try different request body formats
    const requestBody = { jobTitle: jobTitle };
    
    console.log('🔍 Smart Application API - Request body:', requestBody);
    console.log('🔍 Smart Application API - Headers:', headers);

    return this.http.post<SmartApplicationResponse>(url, requestBody, { headers }).pipe(
      tap(response => {
        console.log('✅ Smart Application API - Success response:', response);
      }),
      catchError(error => {
        console.error('❌ Smart Application API - Error:', error);
        console.error('❌ Smart Application API - Error status:', error.status);
        console.error('❌ Smart Application API - Error message:', error.message);
        console.error('❌ Smart Application API - Full error object:', error);
        
        // Check if it's a network error (status 0)
        if (error.status === 0) {
          console.error('❌ Network Error - Backend server might not be running on http://localhost:5000');
          console.error('❌ Please ensure the backend server is running and accessible');
        }
        
        // Try with different request body formats
        console.log('🔄 Smart Application API - Trying alternative request body formats...');
        
        const alternativeBodies = [
          { title: jobTitle },
          { jobTitle: jobTitle, userId: 1 },
          { title: jobTitle, userId: 1 },
          { jobTitle: jobTitle, user: 1 },
          { title: jobTitle, user: 1 },
          { name: jobTitle },
          { jobName: jobTitle },
          { position: jobTitle },
          { role: jobTitle }
        ];
        
        // Try the first alternative format
        const alternativeBody = alternativeBodies[0];
        console.log('🔄 Smart Application API - Trying alternative format:', alternativeBody);
        
        return this.http.post<SmartApplicationResponse>(url, alternativeBody, { headers }).pipe(
          tap(response => {
            console.log('✅ Smart Application API - Alternative format SUCCESS:', response);
          }),
          catchError(alternativeError => {
            console.error('❌ Smart Application API - Alternative format also failed:', alternativeError);
            throw error; // Re-throw original error
          })
        );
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
    console.log('🔍 searchIndustries called with query:', query);
    
    // Try different possible endpoint variations - using same pattern as working Skills API
    const possibleUrls = [
      `${this.API_BASE_URL}/Industries/GetIndustryBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Industry/GetIndustryBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Industries/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Industry/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Industries?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Industry?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/api/Industries/GetIndustryBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/api/Industry/GetIndustryBySearch?query=${encodeURIComponent(query)}`
    ];
    
    console.log('🔍 searchIndustries - possibleUrls:', possibleUrls);
    
    // Use the first URL for now, but log all possibilities
    const url = possibleUrls[0];
    console.log('🔍 Industries API - URL:', url);
    console.log('🔍 Industries API - Alternative URLs to try:', possibleUrls.slice(1));
    console.log('🔍 Industries API - Query:', query);
    
    let headers;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('✅ Industries API - Using authenticated headers');
      console.log('🔑 Industries API - Authorization header:', headers.get('Authorization'));
    } catch (error) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log('⚠️ Industries API - No auth token, using basic headers');
    }
    
    console.log('🔍 Industries API - Headers:', headers);
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Industries API - Success response:', response);
        console.log('✅ Industries API - Response type:', typeof response);
        console.log('✅ Industries API - Response length:', response?.length);
        console.log('✅ Industries API - First item:', response?.[0]);
      }),
      catchError(error => {
        console.error('❌ Industries API - Error:', error);
        console.error('❌ Industries API - Error status:', error.status);
        
        // Try alternative endpoint
        console.log('🔄 Industries API - Trying alternative endpoint...');
        const alternativeUrl = `${this.API_BASE_URL}/Industries/GetIndustryBySearch?query=${encodeURIComponent(query)}`;
        console.log('🔍 Industries API - Alternative URL:', alternativeUrl);
        
        return this.http.get<SearchResult[]>(alternativeUrl, { headers });
      })
    );
  }


  /**
   * Search Skills
   */
  searchSkills(query: string): Observable<SearchResult[]> {
    console.log('🔍 searchSkills called with query:', query);
    
    // Try different possible endpoint variations
    const possibleUrls = [
      `${this.API_BASE_URL}/Skills/GetSkillBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Skill/GetSkillBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Skills/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Skill/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Skills?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Skill?query=${encodeURIComponent(query)}`
    ];
    
    console.log('🔍 searchSkills - possibleUrls:', possibleUrls);
    
    // Use the first URL for now, but log all possibilities
    const url = possibleUrls[0];
    console.log('🔍 Skills API - URL:', url);
    console.log('🔍 Skills API - Alternative URLs to try:', possibleUrls.slice(1));
    console.log('🔍 Skills API - Query:', query);
    
    let headers;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('✅ Skills API - Using authenticated headers');
      console.log('🔑 Skills API - Authorization header:', headers.get('Authorization'));
    } catch (error) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log('⚠️ Skills API - No auth token, using basic headers');
    }
    
    console.log('🔍 Skills API - Headers:', headers);
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Skills API - Success response:', response);
        console.log('✅ Skills API - Response type:', typeof response);
        console.log('✅ Skills API - Response length:', response?.length);
        console.log('✅ Skills API - First item:', response?.[0]);
      }),
      catchError(error => {
        console.error('❌ Skills API - Error:', error);
        console.error('❌ Skills API - Error status:', error.status);
        
        // Try alternative endpoint
        console.log('🔄 Skills API - Trying alternative endpoint...');
        const alternativeUrl = `${this.API_BASE_URL}/Skill/GetSkillBySearch?query=${encodeURIComponent(query)}`;
        console.log('🔍 Skills API - Alternative URL:', alternativeUrl);
        
        return this.http.get<SearchResult[]>(alternativeUrl, { headers });
      })
    );
  }

  /**
   * Search Locations
   */
  searchLocations(query: string): Observable<SearchResult[]> {
    console.log('🔍 searchLocations called with query:', query);
    
    // Try different possible endpoint variations - using same pattern as working Skills API
    const possibleUrls = [
      `${this.API_BASE_URL}/Locations/GetLocationBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Location/GetLocationBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Locations/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Location/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Locations?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Location?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/api/Locations/GetLocationBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/api/Location/GetLocationBySearch?query=${encodeURIComponent(query)}`
    ];
    
    console.log('🔍 searchLocations - possibleUrls:', possibleUrls);
    
    // Use the first URL for now, but log all possibilities
    const url = possibleUrls[0];
    console.log('🔍 Locations API - URL:', url);
    console.log('🔍 Locations API - Alternative URLs to try:', possibleUrls.slice(1));
    console.log('🔍 Locations API - Query:', query);
    
    let headers;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('✅ Locations API - Using authenticated headers');
      console.log('🔑 Locations API - Authorization header:', headers.get('Authorization'));
    } catch (error) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log('⚠️ Locations API - No auth token, using basic headers');
    }
    
    console.log('🔍 Locations API - Headers:', headers);
    
    return this.http.get<SearchResult[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Locations API - Success response:', response);
        console.log('✅ Locations API - Response type:', typeof response);
        console.log('✅ Locations API - Response length:', response?.length);
        console.log('✅ Locations API - First item:', response?.[0]);
      }),
      catchError(error => {
        console.error('❌ Locations API - Error:', error);
        console.error('❌ Locations API - Error status:', error.status);
        
        // Try alternative endpoint
        console.log('🔄 Locations API - Trying alternative endpoint...');
        const alternativeUrl = `${this.API_BASE_URL}/Location/Search?query=${encodeURIComponent(query)}`;
        console.log('🔍 Locations API - Alternative URL:', alternativeUrl);
        
        return this.http.get<SearchResult[]>(alternativeUrl, { headers });
      })
    );
  }

  /**
   * Search Job Titles
   */
  searchJobTitles(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Jobs/GetJobTitleBySearch?query=${encodeURIComponent(query)}`;
    
    let headers;
    try {
      headers = this.authService.getAuthHeaders();
    } catch (error) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    
    return this.http.get<SearchResult[]>(url, { headers });
  }
}
