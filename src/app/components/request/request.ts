import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateSmartApplicationComponent } from '../create-smart-application/create-smart-application';

@Component({
  selector: 'app-request',
  standalone: true,
  imports: [CommonModule, FormsModule, CreateSmartApplicationComponent],
  templateUrl: './request.html',
  styleUrls: ['./request.scss']
})
export class RequestComponent {
  jobSearch = '';
  isDarkMode = true;
  profileImg: string | null = null;
  currentPage = 'Let\'s Get Hired';
  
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

  constructor(private router: Router) {}

  onJobSearch() {
    const query = this.jobSearch.trim();
    if (!query) return;
    
    console.log('Searching for job:', query);
    this.startGenerationProcess();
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
        }, 1000);
      }
    }, 800);
  }

  onMenuClick(page: string) {
    this.currentPage = page;
  }

  onBackToHome() {
    this.currentPage = 'Let\'s Get Hired';
    this.jobSearch = '';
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
}