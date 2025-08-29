import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CreateSmartApplicationComponent } from '../create-smart-application/create-smart-application';
import { GenerateSmartApplicationComponent } from '../generate-smart-application/generate-smart-application';
import { GenerateJobComponent } from '../generatejob/generatejob';
import { PreviewJobOpeningComponent } from '../preview-job/preview-job';
import { SmartApplicationService, SmartApplicationResponse } from '../../services/smart-application.service';
import { AuthService } from '../../services/auth.service';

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
    private authService: AuthService
  ) {}

  ngOnInit() {
    console.log('🚀 RequestComponent initialized');
    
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
    
    // Call the Smart Application API directly without authentication checks
    this.smartApplicationService.generateSmartApplication(query).subscribe({
      next: (response) => {
        console.log('✅ Smart Application API Response:', response);
        this.smartApplicationData = response;
        this.startGenerationProcess();
      },
      error: (error) => {
        console.error('❌ Error generating smart application:', error);
        // Always proceed with the generation process even if API fails
        this.startGenerationProcess();
      }
    });
  }

  onSearchInput() {
    console.log('🔍 Search input changed:', this.jobSearch);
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
    this.currentPage = 'Create Smart Application';
    window.history.pushState({}, '', '/req/create-smart-application');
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