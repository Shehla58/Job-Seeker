import { Component, OnInit } from '@angular/core';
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
    if (!query) return;
    
    console.log('🔍 Searching for job:', query);
    
    // Check authentication before making API call
    if (!this.authService.isAuthenticated()) {
      console.error('❌ User not authenticated, cannot call API');
      alert('Please log in first to use this feature.');
      this.router.navigate(['/sign-in']);
      return;
    }

    console.log('✅ User authenticated, making API call');
    console.log('🔑 Using token:', this.authService.getToken());
    
    // Call the Smart Application API
    this.smartApplicationService.generateSmartApplication(query).subscribe({
      next: (response) => {
        console.log('✅ Smart Application API Response:', response);
        this.smartApplicationData = response;
        this.startGenerationProcess();
      },
      error: (error) => {
        console.error('❌ Error generating smart application:', error);
        
        if (error.status === 400 && error.error?.message === 'User not found.') {
          console.error('❌ Authentication issue - User not found');
          alert('Authentication error. Please log in again.');
          this.authService.logout();
          this.router.navigate(['/sign-in']);
        } else if (error.status === 401) {
          console.error('❌ Unauthorized - Token may be invalid');
          alert('Session expired. Please log in again.');
          this.authService.logout();
          this.router.navigate(['/sign-in']);
        } else {
          console.error('❌ Other error:', error);
          alert('An error occurred. Please try again.');
        }
        
        // Still proceed with the generation process even if API fails
        this.startGenerationProcess();
      }
    });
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
        }, 2000);
      }
    }, 1800);
  }

  onMenuClick(page: string) {
    this.currentPage = page;
  }

  onBackToHome() {
    this.currentPage = 'Let\'s Get Hired';
    this.jobSearch = '';
    this.smartApplicationData = null;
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
  }

  onSmartApplicationNext() {
    // Navigate from create-smart-application to generate-smart-application
    this.currentPage = 'Smart Applications';
    console.log('Navigating to Smart Applications');
  }
}