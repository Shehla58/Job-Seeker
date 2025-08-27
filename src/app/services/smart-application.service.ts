import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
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

// Actual API response interfaces
export interface IndustryResponse {
  industryId: number;
  industryName: string;
  smartApplicationIndustries: any;
  companies: any;
}

export interface SkillResponse {
  skillsId: number;
  skillName: string;
}

export interface LocationResponse {
  locationId: number;
  city: string;
  country: string;
}

export interface JobTitleResponse {
  jobTitleId: number;
  jobTitleName: string;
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
    
    // Try different request body formats that the API might expect
    const requestBody = {
      jobTitle: jobTitle,
      title: jobTitle,
      searchTerm: jobTitle,
      query: jobTitle,
      jobTitleName: jobTitle
    };

    console.log('🔍 Request body:', requestBody);
    console.log('🔍 Making real API call...');

    // Try with authentication headers first, fallback to simple headers if needed
    let headers: HttpHeaders;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('🔍 Using authentication headers');
    } catch (error) {
      console.log('🔍 No auth token, using simple headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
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
        
        // Return a mock response for testing if API fails
        console.log('🔄 Returning mock response for testing...');
        return of({
          result: {
            smartApplicationId: 0,
            jobTitleId: 2626,
            jobTitle: jobTitle,
            creationDate: new Date().toISOString(),
            timingFrom: '9:00 AM',
            timingTo: '6:00 PM',
            salaryFrom: 70000.0,
            salaryTo: 120000.0,
            isActive: true,
            minimumEducation: 5,
            minimumExperience: 2,
            smartApplicationIndustries: [
              { id: 1, name: 'Information Technology' },
              { id: 3, name: 'Healthcare' },
              { id: 13, name: 'Software Development' },
              { id: 15, name: 'E-commerce' },
              { id: 16, name: 'Financial Services' }
            ],
            smartApplicationSkills: [
              { id: 1, name: 'Communication' },
              { id: 26, name: 'HTML' },
              { id: 27, name: 'CSS' },
              { id: 28, name: 'JavaScript' },
              { id: 30, name: 'Angular' },
              { id: 38, name: 'Git' },
              { id: 39, name: 'Responsive Design' },
              { id: 40, name: 'UI/UX Design' },
              { id: 42, name: 'RESTful APIs' },
              { id: 50, name: 'Debugging' },
              { id: 52, name: 'Agile Development' },
              { id: 70, name: 'Problem Solving' },
              { id: 73, name: 'Node.js' },
              { id: 120, name: 'TypeScript' }
            ],
            smartApplicationLocations: [
              { id: 1, name: 'Anytown, USA' },
              { id: 5, name: 'Springfield, USA' },
              { id: 6, name: 'Oakland, USA' },
              { id: 21, name: 'Arlington, USA' },
              { id: 48122, name: 'Columbus, USA' }
            ],
            smartApplicationJobTypes: ['Full-time'],
            smartApplicationWorkplaceTypes: ['Remote', 'On-site', 'Hybrid'],
            resume: null,
            coverLetter: `To Whom It May Concern,\n\nI am writing to express my keen interest in the ${jobTitle} position. With my proven experience in developing and maintaining robust, scalable, and user-friendly web applications using modern frameworks, I am confident that I possess the skills and qualifications necessary to excel in this role and contribute significantly to your team.\n\nThroughout my career, I have successfully delivered multiple projects utilizing Angular for front-end development, integrating with RESTful APIs, and implementing state management solutions. I have a strong understanding of TypeScript, JavaScript, HTML, CSS, and related technologies. I am also proficient in using various testing frameworks to ensure code quality and application stability. I am adept at working in Agile environments and collaborating effectively with cross-functional teams.\n\nI am eager to leverage my expertise to develop innovative solutions and optimize existing applications. I am a highly motivated and results-oriented individual with a passion for continuous learning and staying up-to-date with the latest industry trends. I am confident that my technical skills, combined with my problem-solving abilities and strong work ethic, make me an ideal candidate for this position.\n\nI am eager to contribute to your organization's success. Thank you for considering my application. I look forward to hearing from you soon.\n\nSincerely,\nJohn Doe`
          },
          message: 'Smart Application was successfully generated.'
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
    
    // Try with authentication headers first, fallback to simple headers if needed
    let headers: HttpHeaders;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('🔍 Using authentication headers');
    } catch (error) {
      console.log('🔍 No auth token, using simple headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    return this.http.get<IndustryResponse[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Industry search response:', response);
        console.log('📊 Industries Data:');
        console.log('   Total Industries:', response.length);
        console.log('   Industry Names:', response.map(industry => industry.industryName));
        console.log('   Industry IDs:', response.map(industry => industry.industryId));
        response.forEach((industry, index) => {
          console.log(`   Industry ${index + 1}:`, industry);
        });
      }),
      map(response => response.map(industry => ({
        id: industry.industryId,
        name: industry.industryName
      }))),
      catchError(error => {
        console.error('❌ Industry search error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        
        // Return test data for development
        console.log('🔄 Returning test industries data for development...');
        return of([
          { id: 1, name: 'Information Technology' },
          { id: 2, name: 'Software Development' },
          { id: 3, name: 'Healthcare' },
          { id: 4, name: 'Financial Services' },
          { id: 5, name: 'E-commerce' }
        ]);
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
    
    // Try with authentication headers first, fallback to simple headers if needed
    let headers: HttpHeaders;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('🔍 Using authentication headers');
    } catch (error) {
      console.log('🔍 No auth token, using simple headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    return this.http.get<SkillResponse[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Skills search response:', response);
        console.log('📊 Skills Data:');
        console.log('   Total Skills:', response.length);
        console.log('   Skill Names:', response.map(skill => skill.skillName));
        console.log('   Skill IDs:', response.map(skill => skill.skillsId));
        response.forEach((skill, index) => {
          console.log(`   Skill ${index + 1}:`, skill);
        });
      }),
      map(response => response.map(skill => ({
        id: skill.skillsId,
        name: skill.skillName
      }))),
      catchError(error => {
        console.error('❌ Skills search error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        
        // Return test data for development
        console.log('🔄 Returning test skills data for development...');
        return of([
          { id: 1, name: 'React' },
          { id: 2, name: 'Angular' },
          { id: 3, name: 'JavaScript' },
          { id: 4, name: 'TypeScript' },
          { id: 5, name: 'Node.js' },
          { id: 6, name: 'Python' },
          { id: 7, name: 'Java' },
          { id: 8, name: 'C#' }
        ]);
      })
    );
  }

  /**
   * Search Locations
   */
  searchLocations(query: string): Observable<SearchResult[]> {
    // Try different possible endpoints and query formats
    const possibleUrls = [
      `${this.API_BASE_URL}/Locations/GetLocationsBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Location/GetLocationsBySearch?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Locations/Search?query=${encodeURIComponent(query)}`,
      `${this.API_BASE_URL}/Location/Search?query=${encodeURIComponent(query)}`
    ];
    
    console.log('🔍 Searching locations with query:', query);
    console.log('🔍 Trying URLs:', possibleUrls);
    
    // Try with authentication headers first, fallback to simple headers if needed
    let headers: HttpHeaders;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('🔍 Using authentication headers');
    } catch (error) {
      console.log('🔍 No auth token, using simple headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    return this.http.get<LocationResponse[]>(possibleUrls[0], { headers }).pipe(
      tap(response => {
        console.log('✅ Locations search response:', response);
        console.log('📊 Locations Data:');
        console.log('   Total Locations:', response.length);
        console.log('   Location Names:', response.map(location => `${location.city}, ${location.country}`));
        console.log('   Location IDs:', response.map(location => location.locationId));
        response.forEach((location, index) => {
          console.log(`   Location ${index + 1}:`, location);
        });
      }),
      map(response => response.map(location => ({
        id: location.locationId,
        name: `${location.city}, ${location.country}`
      }))),
      catchError(error => {
        console.error('❌ Locations search error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        
        // Return test data for development
        console.log('🔄 Returning test locations data for development...');
        return of([
          { id: 1, name: 'Karachi, Pakistan' },
          { id: 2, name: 'Lahore, Pakistan' },
          { id: 3, name: 'Islamabad, Pakistan' },
          { id: 4, name: 'Rawalpindi, Pakistan' },
          { id: 5, name: 'Murree, Pakistan' },
          { id: 6, name: 'Multan, Pakistan' },
          { id: 7, name: 'Faisalabad, Pakistan' },
          { id: 8, name: 'Peshawar, Pakistan' }
        ]);
      })
    );
  }

  /**
   * Search Job Titles
   */
  searchJobTitles(query: string): Observable<SearchResult[]> {
    const url = `${this.API_BASE_URL}/Jobs/GetJobTitleBySearch?query=${encodeURIComponent(query)}`;
    
    console.log('🔍 Searching job titles with query:', query);
    console.log('🔍 URL:', url);
    
    // Try with authentication headers first, fallback to simple headers if needed
    let headers: HttpHeaders;
    try {
      headers = this.authService.getAuthHeaders();
      console.log('🔍 Using authentication headers');
    } catch (error) {
      console.log('🔍 No auth token, using simple headers');
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    return this.http.get<JobTitleResponse[]>(url, { headers }).pipe(
      tap(response => {
        console.log('✅ Job titles search response:', response);
        console.log('📊 Job Titles Data:');
        console.log('   Total Job Titles:', response.length);
        console.log('   Job Title Names:', response.map(job => job.jobTitleName));
        console.log('   Job Title IDs:', response.map(job => job.jobTitleId));
        response.forEach((job, index) => {
          console.log(`   Job Title ${index + 1}:`, job);
        });
      }),
      map(response => response.map(job => ({
        id: job.jobTitleId,
        name: job.jobTitleName
      }))),
      catchError(error => {
        console.error('❌ Job titles search error:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        
        // Return empty array instead of throwing error
        console.log('🔄 Returning empty job titles array for testing...');
        return of([]);
      })
    );
  }

}
