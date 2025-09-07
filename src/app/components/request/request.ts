import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CreateSmartApplicationComponent } from '../create-smart-application/create-smart-application';
import { GenerateSmartApplicationComponent } from '../generate-smart-application/generate-smart-application';
import { GenerateJobComponent } from '../generatejob/generatejob';
import { PreviewJobOpeningComponent } from '../preview-job/preview-job';
import { SmartApplicationService, SmartApplicationResponse, SearchResult } from '../../services/smart-application.service';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-request',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, CreateSmartApplicationComponent, GenerateSmartApplicationComponent, GenerateJobComponent, PreviewJobOpeningComponent],
  templateUrl: './request.html',
  styleUrls: ['./request.scss']
})
export class RequestComponent implements OnInit {
  jobSearch = '';
  isDarkMode = true;
  profileImg: string | null = null;
  currentPage = 'Let\'s Get Hired';
  generatedJobData: any = null;
  smartApplicationData: SmartApplicationResponse | null = null;
  showLogoutDropdown = false;
  username = 'Hafiz Huzaifa Ahmad'; // Default name
  
  // Search suggestions properties
  searchSuggestions: SearchResult[] = [];
  showSearchSuggestions = false;
  isLoadingSuggestions = false;
  
  // Generation transition properties
  isGenerating = false;
  currentStepIndex = 0;
  currentStep = '';
  generationSteps = [
    'Industries',
    'Preferences', 
    'Skills',
    'Job'
  ];

  constructor(
    private router: Router,
    private smartApplicationService: SmartApplicationService,
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit() {
    console.log('🚀 RequestComponent initialized');
    
    // Set the authentication token for testing
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiIzZjBmNjZhMS0wZWI0LTQ5M2QtOWI5Ni0yNDZmYjZhODM5NmQiLCJ1bmlxdWVfbmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huZG9lQGV4YW1wbGUuY29tIiwibmJmIjoxNzU3MDk5MzA1LCJleHAiOjE3NTcxODU3MDQsImlhdCI6MTc1NzA5OTMwNSwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTU1IiwiYXVkIjoiaHR0cDovL2xvY2FsaG9zdDo0MjAwIn0.OH5NXJAgu_XZxJ1cdlV-wsMp0Rv0nWmdH4oSurP3ejU';
    this.authService.setToken(token);
    console.log('🔑 Authentication token set for API calls');
    
    // Get username from service
    this.userService.username$.subscribe(username => {
      this.username = username;
    });
    
    // Listen to router events to update current page
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      const url = this.router.url;
      if (url.includes('create-smart-application')) {
        this.currentPage = 'Create Smart Application';
      } else if (url.includes('generate-smart-application')) {
        this.currentPage = 'Smart Applications';
      } else if (url === '/req' || url === '/req/') {
        this.currentPage = 'Let\'s Get Hired';
      }
    });
  }

  onJobSearch() {
    const query = this.jobSearch.trim();
    console.log('🔍 onJobSearch called with query:', query);
    console.log('🔘 Search button clicked');
    console.log('🔍 Current jobSearch value:', this.jobSearch);
    if (!query) {
      console.log('❌ Query is empty, returning');
      return;
    }
    
    console.log('🔍 Searching for job:', query);
    console.log('🚀 Starting generation process...');
    
    // Always start the generation process immediately (don't wait for API)
    this.startGenerationProcess();
    
    // Call the Smart Application API in background
    console.log('🚀 Calling Smart Application API with query:', query);
    console.log('🚀 About to call generateSmartApplication...');
    this.smartApplicationService.generateSmartApplication(query).subscribe({
      next: (response) => {
        console.log('✅ Smart Application API Response received!');
        console.log('✅ Smart Application API Response:', response);
        console.log('📊 API Response Result:', response.result);
        console.log('📊 Job Title from API:', response.result?.jobTitle);
        console.log('📊 Industries from API:', response.result?.smartApplicationIndustries);
        console.log('📊 Skills from API:', response.result?.smartApplicationSkills);
        console.log('📊 Locations from API:', response.result?.smartApplicationLocations);
        console.log('📊 Cover Letter from API:', response.result?.coverLetter);
        this.smartApplicationData = response;
        console.log('✅ smartApplicationData set to:', this.smartApplicationData);
        console.log('✅ smartApplicationData.result:', this.smartApplicationData?.result);
      },
      error: (error) => {
        console.error('❌ Error generating smart application:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error details:', error);
        
        // Keep smartApplicationData as null when API fails
        this.smartApplicationData = null;
        console.log('⚠️ Smart Application API failed - no data will be shown');
      }
    });
  }

  onSearchInput() {
    console.log('🔍 Search input changed:', this.jobSearch);
  }

  onSearchInputClick() {
    console.log('🔍 Search input clicked:', this.jobSearch);
    // If there's text in the search box, trigger the job generation process
    if (this.jobSearch.trim()) {
      console.log('🚀 Triggering job generation from search input click');
      this.onJobSearch();
    }
  }

  testSearch() {
    console.log('🧪 Test search method called');
    this.jobSearch = 'Software Engineer';
    this.onJobSearch();
  }

  startGenerationProcess() {
    this.isGenerating = true;
    this.currentStepIndex = 0;
    this.currentStep = this.generationSteps[0];
    
    const interval = setInterval(() => {
      this.currentStepIndex++;
      
      if (this.currentStepIndex < this.generationSteps.length) {
        this.currentStep = this.generationSteps[this.currentStepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isGenerating = false;
          this.currentPage = 'Create Smart Application';
          window.history.pushState({}, '', '/req/create-smart-application');
        }, 2000);
      }
    }, 1800);
  }

  onMenuClick(page: string) {
    this.currentPage = page;
    
    // Clear search when going back to home
    if (page === 'Let\'s Get Hired') {
      this.jobSearch = '';
      this.smartApplicationData = null;
    }
    
    // Update URL using History API without actually navigating
    switch(page) {
      case 'Let\'s Get Hired':
        window.history.pushState({}, '', '/req');
        break;
      case 'Create Smart Application':
        window.history.pushState({}, '', '/req/create-smart-application');
        break;
      case 'Smart Applications':
        window.history.pushState({}, '', '/req/generate-smart-application');
        break;
      case 'My Jobs':
        window.history.pushState({}, '', '/req/generate-job');
        break;
      case 'Preview Job':
        window.history.pushState({}, '', '/req/preview-job');
        break;
    }
  }

  onBackToHome() {
    this.currentPage = 'Let\'s Get Hired';
    this.jobSearch = '';
    this.smartApplicationData = null;
    window.history.pushState({}, '', '/req');
  }

  // Also clear search when navigating back to home via menu


  onThemeToggle() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  onCreateAppClick() {
    console.log('Create Smart App clicked');
  }

  onAppToggle() {
    console.log('App toggle changed');
  }

  onDeleteClick() {
    console.log('Delete clicked');
  }

  onViewResumeClick() {
    console.log('View resume clicked');
  }

  onJobGenerated(jobData: any) {
    this.generatedJobData = jobData;
    this.currentPage = 'Preview Job';
    window.history.pushState({}, '', '/req/preview-job');
  }

  onSmartApplicationNext() {
    // Navigate from create-smart-application to generate-smart-application
    this.currentPage = 'Smart Applications';
    window.history.pushState({}, '', '/req/generate-smart-application');
    console.log('Navigating to Smart Applications');
  }

  onSetPreferencesManually() {
    // Navigate to create-smart-application for manual data entry
    console.log('🚀 Set preferences manually clicked - navigating to create-smart-application');
    console.log('🔍 Current jobSearch value:', this.jobSearch);
    
    // Call API to populate form data based on job title
    if (this.jobSearch && this.jobSearch.trim()) {
      console.log('🔍 Calling API to populate form data for job title:', this.jobSearch);
      this.smartApplicationService.generateSmartApplication(this.jobSearch).subscribe({
        next: (response) => {
          console.log('✅ API response received for manual preferences:', response);
          console.log('📊 API Response Result:', response.result);
          console.log('📊 Job Title from API:', response.result?.jobTitle);
          console.log('📊 Industries from API:', response.result?.smartApplicationIndustries);
          console.log('📊 Skills from API:', response.result?.smartApplicationSkills);
          console.log('📊 Locations from API:', response.result?.smartApplicationLocations);
          console.log('📊 Cover Letter from API:', response.result?.coverLetter);
          
          // Store the API data
          this.smartApplicationData = response;
          console.log('✅ smartApplicationData set for manual preferences:', this.smartApplicationData);
          
          // Navigate to create-smart-application with the API data
          this.currentPage = 'Create Smart Application';
          window.history.pushState({}, '', '/req/create-smart-application');
          console.log('✅ Navigated to Create Smart Application with API data');
        },
        error: (error) => {
          console.error('❌ Error generating smart application for manual preferences:', error);
          console.error('❌ Error status:', error.status);
          console.error('❌ Error message:', error.message);
          
          // Still navigate even if API fails, but with null data
          this.smartApplicationData = null;
          this.currentPage = 'Create Smart Application';
          window.history.pushState({}, '', '/req/create-smart-application');
          console.log('⚠️ Navigated to Create Smart Application without API data due to error');
        }
      });
    } else {
      console.log('⚠️ No job title available for API call - navigating with empty form');
      // Navigate without API data if no job title
      this.smartApplicationData = null;
      this.currentPage = 'Create Smart Application';
      window.history.pushState({}, '', '/req/create-smart-application');
    }
  }

  toggleLogoutDropdown(): void {
    console.log('🚀 Toggle logout dropdown called');
    this.showLogoutDropdown = !this.showLogoutDropdown;
    console.log('Dropdown toggled:', this.showLogoutDropdown);
  }

  // Alternative method name in case of conflicts
  toggleDropdown(): void {
    this.toggleLogoutDropdown();
  }

  logout() {
    console.log('🚪 Logging out user...');
    this.authService.logout();
    this.showLogoutDropdown = false;
    this.router.navigate(['/signin']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.profile-card')) {
      this.showLogoutDropdown = false;
    }
  }
}