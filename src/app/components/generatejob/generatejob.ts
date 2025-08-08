import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-generate-job',
  templateUrl: './generate-job.html',
  styleUrls: ['./generate-job.scss']
})
export class GenerateJobComponent implements OnInit {
  
  jobDescription: string = '';
  isDarkMode: boolean = true;
  isGenerating: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize component
    this.loadDarkModePreference();
  }

  /**
   * Toggle dark mode functionality
   */
  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    this.saveDarkModePreference();
    this.applyDarkMode();
  }

  /**
   * Load dark mode preference from localStorage
   */
  private loadDarkModePreference(): void {
    const savedMode = localStorage.getItem('darkMode');
    this.isDarkMode = savedMode ? JSON.parse(savedMode) : true;
    this.applyDarkMode();
  }

  /**
   * Save dark mode preference to localStorage
   */
  private saveDarkModePreference(): void {
    localStorage.setItem('darkMode', JSON.stringify(this.isDarkMode));
  }

  /**
   * Apply dark mode to the document
   */
  private applyDarkMode(): void {
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  /**
   * Handle input change in the textarea
   */
  onInputChange(): void {
    // Auto-resize textarea if needed
    const textarea = document.querySelector('.job-description-input') as HTMLTextAreaElement;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.max(200, textarea.scrollHeight) + 'px';
    }
  }

  /**
   * Generate job opening based on description
   */
  generateJobOpening(): void {
    if (!this.jobDescription.trim()) {
      return;
    }

    this.isGenerating = true;

    // Simulate API call with timeout
    setTimeout(() => {
      this.isGenerating = false;
      
      // Here you would typically make an API call to generate the job opening
      // For now, we'll just show a success message and navigate
      this.showSuccessMessage();
      
      // Navigate to the generated job opening page
      // this.router.navigate(['/job-openings/generated'], { 
      //   state: { jobDescription: this.jobDescription } 
      // });
    }, 2000);
  }

  /**
   * Show success message after generation
   */
  private showSuccessMessage(): void {
    // Create a temporary success message
    const message = document.createElement('div');
    message.className = 'success-message';
    message.textContent = 'Job opening generated successfully!';
    message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #22c55e;
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      font-family: 'Montserrat', sans-serif;
      font-weight: 600;
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(message);

    // Remove message after 3 seconds
    setTimeout(() => {
      message.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (message.parentNode) {
          message.parentNode.removeChild(message);
        }
      }, 300);
    }, 3000);
  }

  /**
   * Navigate to manual job creation
   */
  createManually(): void {
    this.router.navigate(['/job-openings/create']);
  }

  /**
   * Handle breadcrumb navigation
   */
  navigateToBreadcrumb(route: string): void {
    switch (route) {
      case 'company':
        this.router.navigate(['/company']);
        break;
      case 'job-openings':
        this.router.navigate(['/job-openings']);
        break;
      case 'generate':
        // Already on this page
        break;
    }
  }

  /**
   * Handle keyboard shortcuts
   */
  onKeyDown(event: KeyboardEvent): void {
    // Ctrl/Cmd + Enter to generate
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      this.generateJobOpening();
    }
  }
}
