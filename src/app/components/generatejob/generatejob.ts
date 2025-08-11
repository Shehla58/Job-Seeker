
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-generatejob',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './generatejob.html',
//   styleUrls: ['./generatejob.scss']
// })
// export class Generatejob {
//   jobData = {
//     title: '',
//     company: '',
//     location: '',
//     type: '',
//     description: '',
//     requirements: '',
//     salary: '',
//     benefits: '',
//     experience: '',
//     skills: []
//   };

//   availableSkills = [
//     'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Node.js',
//     'Python', 'Java', 'C#', '.NET', 'PHP', 'Ruby', 'Go', 'Rust',
//     'HTML', 'CSS', 'SASS', 'Bootstrap', 'Tailwind CSS',
//     'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase',
//     'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
//     'Git', 'GitHub', 'GitLab', 'CI/CD', 'Jenkins',
//     'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum'
//   ];

//   selectedSkills: string[] = [];

//   constructor(private router: Router) {}

//   generateJob() {
//     if (this.jobData.title && this.jobData.company) {
//       console.log('Generating job:', this.jobData);
//       // Navigate to preview job page
//       this.router.navigate(['/preview-job']);
//     }
//   }

//   toggleSkill(skill: string) {
//     const index = this.selectedSkills.indexOf(skill);
//     if (index > -1) {
//       this.selectedSkills.splice(index, 1);
//     } else {
//       this.selectedSkills.push(skill);
//     }
//     this.jobData.skills = [...this.selectedSkills];
//   }

//   isSkillSelected(skill: string): boolean {
//     return this.selectedSkills.includes(skill);
//   }

//   clearForm() {
//     this.jobData = {
//       title: '',
//       company: '',
//       location: '',
//       type: '',
//       description: '',
//       requirements: '',
//       salary: '',
//       benefits: '',
//       experience: '',
//       skills: []
//     };
//     this.selectedSkills = [];
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-generate-job',
//   templateUrl: './generate-job.html',
//   styleUrls: ['./generate-job.scss']
// })
// export class GenerateJobComponent implements OnInit {
  
//   jobDescription: string = '';
//   isDarkMode: boolean = true;
//   isGenerating: boolean = false;

//   constructor(private router: Router) {}

//   ngOnInit(): void {
//     // Initialize component
//     this.loadDarkModePreference();
//   }

//   /**
//    * Toggle dark mode functionality
//    */
//   toggleDarkMode(): void {
//     this.isDarkMode = !this.isDarkMode;
//     this.saveDarkModePreference();
//     this.applyDarkMode();
//   }

//   /**
//    * Load dark mode preference from localStorage
//    */
//   private loadDarkModePreference(): void {
//     const savedMode = localStorage.getItem('darkMode');
//     this.isDarkMode = savedMode ? JSON.parse(savedMode) : true;
//     this.applyDarkMode();
//   }

//   /**
//    * Save dark mode preference to localStorage
//    */
//   private saveDarkModePreference(): void {
//     localStorage.setItem('darkMode', JSON.stringify(this.isDarkMode));
//   }

//   /**
//    * Apply dark mode to the document
//    */
//   private applyDarkMode(): void {
//     if (this.isDarkMode) {
//       document.body.classList.add('dark-mode');
//     } else {
//       document.body.classList.remove('dark-mode');
//     }
//   }

//   /**
//    * Handle input change in the textarea
//    */
//   onInputChange(): void {
//     // Auto-resize textarea if needed
//     const textarea = document.querySelector('.job-description-input') as HTMLTextAreaElement;
//     if (textarea) {
//       textarea.style.height = 'auto';
//       textarea.style.height = Math.max(200, textarea.scrollHeight) + 'px';
//     }
//   }

//   /**
//    * Generate job opening based on description
//    */
//   generateJobOpening(): void {
//     if (!this.jobDescription.trim()) {
//       return;
//     }

//     this.isGenerating = true;

//     // Simulate API call with timeout
//     setTimeout(() => {
//       this.isGenerating = false;
      
//       // Here you would typically make an API call to generate the job opening
//       // For now, we'll just show a success message and navigate
//       this.showSuccessMessage();
      
//       // Navigate to the generated job opening page
//       // this.router.navigate(['/job-openings/generated'], { 
//       //   state: { jobDescription: this.jobDescription } 
//       // });
//     }, 2000);
//   }

//   /**
//    * Show success message after generation
//    */
//   private showSuccessMessage(): void {
//     // Create a temporary success message
//     const message = document.createElement('div');
//     message.className = 'success-message';
//     message.textContent = 'Job opening generated successfully!';
//     message.style.cssText = `
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       background: #22c55e;
//       color: white;
//       padding: 16px 24px;
//       border-radius: 8px;
//       font-family: 'Montserrat', sans-serif;
//       font-weight: 600;
//       z-index: 1000;
//       animation: slideIn 0.3s ease-out;
//     `;

//     document.body.appendChild(message);

//     // Remove message after 3 seconds
//     setTimeout(() => {
//       message.style.animation = 'slideOut 0.3s ease-in';
//       setTimeout(() => {
//         if (message.parentNode) {
//           message.parentNode.removeChild(message);
//         }
//       }, 300);
//     }, 3000);
//   }

//   /**
//    * Navigate to manual job creation
//    */
//   createManually(): void {
//     this.router.navigate(['/job-openings/create']);
//   }

//   /**
//    * Handle breadcrumb navigation
//    */
//   navigateToBreadcrumb(route: string): void {
//     switch (route) {
//       case 'company':
//         this.router.navigate(['/company']);
//         break;
//       case 'job-openings':
//         this.router.navigate(['/job-openings']);
//         break;
//       case 'generate':
//         // Already on this page
//         break;
//     }
//   }

//   /**
//    * Handle keyboard shortcuts
//    */
//   onKeyDown(event: KeyboardEvent): void {
//     // Ctrl/Cmd + Enter to generate
//     if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
//       event.preventDefault();
//       this.generateJobOpening();
//     }
//   }
// }

import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-generatejob',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './generatejob.html',
  styleUrls: ['./generatejob.scss']
})
export class GenerateJobComponent {
  @Output() jobGenerated = new EventEmitter<any>();
  
  // Template-bound fields (fixes NG9 errors)
  jobDescription: string = '';
  isDarkMode: boolean = true;
  isGenerating: boolean = false;
  
  // Generation transition states
  isGeneratingTransition = false;
  currentGenerationStepIndex = 0;
  currentGenerationStep = '';
  generationSteps = [
    'Generating Job Details',
    'Generating Requirements', 
    'Generating Hiring Process'
  ];

  // Strongly typed job data to avoid never[] inference on skills
  jobData: {
    title: string;
    company: string;
    location: string;
    type: string;
    description: string;
    requirements: string;
    salary: string;
    benefits: string;
    experience: string;
    skills: string[];
  } = {
    title: '',
    company: '',
    location: '',
    type: '',
    description: '',
    requirements: '',
    salary: '',
    benefits: '',
    experience: '',
    skills: [] as string[]
  };

  availableSkills = [
    'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Node.js',
    'Python', 'Java', 'C#', '.NET', 'PHP', 'Ruby', 'Go', 'Rust',
    'HTML', 'CSS', 'SASS', 'Bootstrap', 'Tailwind CSS',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase',
    'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
    'Git', 'GitHub', 'GitLab', 'CI/CD', 'Jenkins',
    'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum'
  ];

  selectedSkills: string[] = [];

  constructor(private router: Router) {}

  generateJob() {
    if (this.jobData.title && this.jobData.company) {
      console.log('Generating job:', this.jobData);
      // Navigate to preview job page
      this.router.navigate(['/preview-job']);
    }
  }

  toggleSkill(skill: string) {
    const index = this.selectedSkills.indexOf(skill);
    if (index > -1) {
      this.selectedSkills.splice(index, 1);
    } else {
      this.selectedSkills.push(skill);
    }
    this.jobData.skills = [...this.selectedSkills];
  }

  isSkillSelected(skill: string): boolean {
    return this.selectedSkills.includes(skill);
  }

  clearForm() {
    this.jobData = {
      title: '',
      company: '',
      location: '',
      type: '',
      description: '',
      requirements: '',
      salary: '',
      benefits: '',
      experience: '',
      skills: [] as string[]
    };
    this.selectedSkills = [];
  }

  // Methods referenced by template
  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode', this.isDarkMode);
  }

  onInputChange(): void {
    // Auto-resize the textarea smoothly
    const textarea = document.querySelector('.job-description-input') as HTMLTextAreaElement | null;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = Math.max(200, textarea.scrollHeight) + 'px';
  }

  generateJobOpening(): void {
    if (!this.jobDescription || !this.jobDescription.trim()) return;
    
    this.isGeneratingTransition = true;
    this.startGenerationTransition();
  }

  startGenerationTransition() {
    this.currentGenerationStepIndex = 0;
    this.currentGenerationStep = this.generationSteps[0];
    
    const interval = setInterval(() => {
      this.currentGenerationStepIndex++;
      
      if (this.currentGenerationStepIndex < this.generationSteps.length) {
        this.currentGenerationStep = this.generationSteps[this.currentGenerationStepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isGeneratingTransition = false;
          
          // Create sample job data
          const generatedJobData = {
            title: 'Senior Software Engineer',
            company: 'TechCorp Solutions',
            location: 'Remote / New York, NY',
            type: 'Full-time',
            description: 'We are looking for a Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining high-quality software solutions.',
            requirements: [
              '5+ years of experience in software development',
              'Strong proficiency in JavaScript, TypeScript, and React',
              'Experience with cloud platforms (AWS, Azure, or GCP)',
              'Knowledge of microservices architecture',
              'Excellent problem-solving and communication skills'
            ],
            skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'AWS', 'Microservices'],
            salary: '$120,000 - $150,000',
            benefits: ['Health Insurance', '401k', 'Remote Work', 'Flexible Hours'],
            experience: '5+ years'
          };
          
          // Emit the generated job data
          this.jobGenerated.emit(generatedJobData);
        }, 1000);
      }
    }, 1500);
  }

  createManually(): void {
    // Navigate to manual creation page if route exists
    try {
      this.router.navigate(['/job-openings/create']);
    } catch {
      console.log('Navigate to manual creation');
    }
  }
}