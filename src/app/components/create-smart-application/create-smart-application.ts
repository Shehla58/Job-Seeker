// import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-create-smart-application',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './create-smart-application.html',
//   styleUrls: ['./create-smart-application.scss']
// })
// export class CreateSmartApplicationComponent implements OnInit {
//   @Input() jobTitle: string = '';
//   @Output() backToHome = new EventEmitter<void>();

//   // Form data
//   formData = {
//     jobTitle: '',
//     educationLevel: 'Bachelor\'s Degree',
//     experienceLevel: '3+ years',
//     fromSalary: 50000,
//     toSalary: 80000,
//     activateSmart: true,
//     coverLetter: '',
//     selectedResume: 'resume-13.pdf',
//     workplaceTypes: {
//       onsite: true,
//       remote: false,
//       hybrid: false
//     },
//     jobTypes: {
//       fullTime: true,
//       partTime: false,
//       contract: false,
//       internship: false
//     }
//   };

//   // Time dropdowns
//   hours = Array.from({length: 12}, (_, i) => i + 1);
//   minutes = Array.from({length: 60}, (_, i) => i);
//   meridiem = ['AM', 'PM'];

//   fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
//   toTime = { hour: 6, minute: 0, meridiem: 'PM' };

//   // Selected tags
//   selectedIndustries: string[] = [];
//   selectedSkills: string[] = [];
//   selectedLocations: string[] = [];



//   // Launch and success states
//   isLaunching = false;
//   isSuccess = false;
//   currentLaunchStepIndex = 0;
//   currentLaunchStep = '';
//   launchSteps = [
//     'Smart Application',
//     'Preferences',
//     'Resume',
//     'Profile'
//   ];

//   // Loading transition states
//   isLoadingTransition = false;
//   currentLoadingStepIndex = 0;
//   currentLoadingStep = '';
//   loadingSteps = [
//     'Loading Smart App',
//     'Loading Status', 
//     'Loading Preferences',
//     'Loading Resume'
//   ];

//   // Success animation
//   particles: any[] = [];
//   floatingConfetti: any[] = [];

//   constructor(private router: Router) {
//     this.generateParticles();
//     this.generateConfetti();
//   }

//   ngOnInit() {
//     this.formData.jobTitle = this.jobTitle;
//   }

//   // Tag management
//   addIndustry(event: any) {
//     const value = event.target.value.trim();
//     if (value && !this.selectedIndustries.includes(value)) {
//       this.selectedIndustries.push(value);
//       event.target.value = '';
//     }
//   }

//   removeIndustry(industry: string) {
//     this.selectedIndustries = this.selectedIndustries.filter(i => i !== industry);
//   }

//   addSkill(event: any) {
//     const value = event.target.value.trim();
//     if (value && !this.selectedSkills.includes(value)) {
//       this.selectedSkills.push(value);
//       event.target.value = '';
//     }
//   }

//   removeSkill(skill: string) {
//     this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
//   }

//   addLocation(event: any) {
//     const value = event.target.value.trim();
//     if (value && !this.selectedLocations.includes(value)) {
//       this.selectedLocations.push(value);
//       event.target.value = '';
//     }
//   }

//   removeLocation(location: string) {
//     this.selectedLocations = this.selectedLocations.filter(l => l !== location);
//   }

//   // Launch process
//   onLaunchNow() {
//     this.isLaunching = true;
//     this.startLaunchProcess();
//   }

//   startLaunchProcess() {
//     this.currentLaunchStepIndex = 0;
//     this.currentLaunchStep = this.launchSteps[0];
    
//     const interval = setInterval(() => {
//       this.currentLaunchStepIndex++;
      
//       if (this.currentLaunchStepIndex < this.launchSteps.length) {
//         this.currentLaunchStep = this.launchSteps[this.currentLaunchStepIndex];
//       } else {
//         clearInterval(interval);
//         setTimeout(() => {
//           this.isLaunching = false;
//           this.isSuccess = true;
//         }, 1000);
//       }
//     }, 1500);
//   }

//   // Next button click - start loading transition
//   onNext() {
//     this.isSuccess = false;
//     this.isLoadingTransition = true;
//     this.startLoadingTransition();
//   }

//   startLoadingTransition() {
//     this.currentLoadingStepIndex = 0;
//     this.currentLoadingStep = this.loadingSteps[0];
    
//     const interval = setInterval(() => {
//       this.currentLoadingStepIndex++;
      
//       if (this.currentLoadingStepIndex < this.loadingSteps.length) {
//         this.currentLoadingStep = this.loadingSteps[this.currentLoadingStepIndex];
//       } else {
//         clearInterval(interval);
//         setTimeout(() => {
//           this.isLoadingTransition = false;
//           // Navigate to smart applications page
//           this.router.navigate(['/req/generate-smart-application']);
//         }, 1000);
//       }
//     }, 1500);
//   }

//   // Resume actions
//   onUploadResume() {
//     console.log('Upload resume clicked');
//   }

//   onCreateResume() {
//     console.log('Create resume clicked');
//   }

//   onViewResume() {
//     console.log('View resume clicked');
//   }

//   // Animation helpers
//   generateParticles() {
//     this.particles = Array.from({ length: 20 }, () => ({
//       left: Math.random() * 100,
//       top: Math.random() * 100,
//       delay: Math.random() * 6,
//       duration: 4 + Math.random() * 4,
//       color: ['#3f9cff', '#22c55e', '#ff5370', '#f59e0b'][Math.floor(Math.random() * 4)]
//     }));
//   }

//   generateConfetti() {
//     this.floatingConfetti = Array.from({ length: 15 }, () => ({
//       left: Math.random() * 100,
//       delay: Math.random() * 4,
//       duration: 3 + Math.random() * 3,
//       color: ['#3f9cff', '#22c55e', '#ff5370', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)]
//     }));
//   }
// }

import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-smart-application',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss']
})
export class CreateSmartApplicationComponent implements OnInit {
  @Input() jobTitle: string = '';
  @Output() backToHome = new EventEmitter<void>();

  // Form data
  formData = {
    jobTitle: '',
    educationLevel: 'Bachelor\'s Degree',
    experienceLevel: '3+ years',
    fromSalary: 50000,
    toSalary: 80000,
    activateSmart: true,
    coverLetter: '',
    selectedResume: 'resume-13.pdf',
    workplaceTypes: {
      onsite: true,
      remote: false,
      hybrid: false
    },
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    }
  };

  // Time dropdowns
  hours = Array.from({length: 12}, (_, i) => i + 1);
  minutes = Array.from({length: 60}, (_, i) => i);
  meridiem = ['AM', 'PM'];

  fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
  toTime = { hour: 6, minute: 0, meridiem: 'PM' };

  // Selected tags
  selectedIndustries: string[] = [];
  selectedSkills: string[] = [];
  selectedLocations: string[] = [];



  // Launch and success states
  isLaunching = false;
  isSuccess = false;
  currentLaunchStepIndex = 0;
  currentLaunchStep = '';
  launchSteps = [
    'Smart Application',
    'Preferences',
    'Resume',
    'Profile'
  ];

  // Loading transition states
  isLoadingTransition = false;
  currentLoadingStepIndex = 0;
  currentLoadingStep = '';
  loadingSteps = [
    'Loading Preferences',
    'Loading Skills',
    'Loading Smart App'
  ];

  // Success animation
  particles: any[] = [];
  floatingConfetti: any[] = [];

  constructor(private router: Router) {
    this.generateParticles();
    this.generateConfetti();
  }

  ngOnInit() {
    this.formData.jobTitle = this.jobTitle;
  }

  // Tag management
  addIndustry(event: any) {
    const value = event.target.value.trim();
    if (value && !this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      event.target.value = '';
    }
  }

  removeIndustry(industry: string) {
    this.selectedIndustries = this.selectedIndustries.filter(i => i !== industry);
  }

  addSkill(event: any) {
    const value = event.target.value.trim();
    if (value && !this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      event.target.value = '';
    }
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
  }

  addLocation(event: any) {
    const value = event.target.value.trim();
    if (value && !this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
      event.target.value = '';
    }
  }

  removeLocation(location: string) {
    this.selectedLocations = this.selectedLocations.filter(l => l !== location);
  }

  // Launch process
  onLaunchNow() {
    this.isLaunching = true;
    this.startLaunchProcess();
  }

  startLaunchProcess() {
    this.currentLaunchStepIndex = 0;
    this.currentLaunchStep = this.launchSteps[0];
    
    const interval = setInterval(() => {
      this.currentLaunchStepIndex++;
      
      if (this.currentLaunchStepIndex < this.launchSteps.length) {
        this.currentLaunchStep = this.launchSteps[this.currentLaunchStepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isLaunching = false;
          this.isSuccess = true;
        }, 1000);
      }
    }, 1500);
  }

  // Next button click - start loading transition
  onNext() {
    this.isSuccess = false;
    this.isLoadingTransition = true;
    this.startLoadingTransition();
  }

  startLoadingTransition() {
    this.currentLoadingStepIndex = 0;
    this.currentLoadingStep = this.loadingSteps[0];
    
    const interval = setInterval(() => {
      this.currentLoadingStepIndex++;
      
      if (this.currentLoadingStepIndex < this.loadingSteps.length) {
        this.currentLoadingStep = this.loadingSteps[this.currentLoadingStepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isLoadingTransition = false;
          // Navigate to smart applications page
          this.router.navigate(['/req/generate-smart-application']);
        }, 1000);
      }
    }, 1500);
  }

  // Resume actions
  onUploadResume() {
    console.log('Upload resume clicked');
  }

  onCreateResume() {
    console.log('Create resume clicked');
  }

  onViewResume() {
    console.log('View resume clicked');
  }

  // Animation helpers
  generateParticles() {
    this.particles = Array.from({ length: 20 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 4,
      color: ['#3f9cff', '#22c55e', '#ff5370', '#f59e0b'][Math.floor(Math.random() * 4)]
    }));
  }

  generateConfetti() {
    this.floatingConfetti = Array.from({ length: 15 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 3,
      color: ['#3f9cff', '#22c55e', '#ff5370', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)]
    }));
  }
}
