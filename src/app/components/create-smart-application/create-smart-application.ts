// import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-create-smart-application',
//   templateUrl: './create-smart-application.html',
//   styleUrls: ['./create-smart-application.scss'],
//   standalone: true,
//   imports: [CommonModule, FormsModule]
// })
// export class CreateSmartApplicationComponent implements OnInit {
//   @Input() jobTitle: string = '';
//   @Output() backToHome = new EventEmitter<void>();

//   // Time dropdown sources
//   hours: string[] = Array.from({ length: 12 }, (_, i) => `${i + 1}`.padStart(2, '0'));
//   minutes: string[] = ['00', '15', '30', '45'];
//   meridiem: Array<'AM' | 'PM'> = ['AM', 'PM'];

//   // From / To time (12h clock, per screenshots)
//   fromTime = { hour: '09', minute: '00', meridiem: 'AM' as 'AM' | 'PM' };
//   toTime = { hour: '06', minute: '00', meridiem: 'PM' as 'AM' | 'PM' };

//   // Form data
//   formData = {
//     jobTitle: 'Chief Software Engineer',
//     educationLevel: "Bachelor's Degree",
//     experienceLevel: '5+ years',
//     fromSalary: 80000,
//     toSalary: 150000,
//     jobTypes: {
//       fullTime: true,
//       partTime: false,
//       contract: false,
//       internship: false
//     },
//     workplaceTypes: {
//       onsite: false,
//       remote: true,
//       hybrid: true
//     },
//     activateSmart: true,
//     coverLetter: `As a highly experienced and results-oriented software engineering leader, I am eager to contribute my expertise to a forward-thinking organization. With a proven track record of architecting and delivering complex, scalable software solutions, I am confident in my ability to lead and mentor high-performing engineering teams. My deep understanding of software development methodologies, coupled with my passion for innovation, enables me to drive technical excellence and deliver exceptional business outcomes. I am particularly adept at fostering a collaborative and supportive environment where engineers can thrive and reach their full potential. My experience in [mention specific technologies and industries from previous roles] aligns perfectly with the requirements of this position, and I am excited to leverage my skills and knowledge to contribute to your company's success. I am committed to building robust, reliable, and secure software systems that meet the evolving needs of your customers and stakeholders. I am confident that my leadership and technical skills will make a significant impact on your organization.`,
//     selectedResume: 'resume-13.pdf'
//   };

//   // Pills (exact from screenshots)
//   selectedIndustries: string[] = [
//     'Software Development',
//     'Information Technology',
//     'E-commerce',
//     'Telecommunications',
//     'Financial Services'
//   ];

//   selectedSkills: string[] = [
//     'DevOps',
//     'Software Architecture',
//     'Microservices',
//     'Cloud Computing',
//     'Database Management',
//     'Code Review',
//     'Project Management',
//     'Technical Documentation',
//     'Risk Management',
//     'Strategic Planning',
//     'Communication',
//     'Problem-Solving',
//     'agile development',
//     'Software Development Life Cycle (SDLC)',
//     'System Design',
//     'Leadership',
//     'Team Management',
//     'Mentoring',
//     'Budget Management',
//     'Performance Optimization'
//   ];

//   selectedLocations: string[] = [
//     'Rawalpindi, Pakistan',
//     'Islamabad, Pakistan',
//     'Taxila, Pakistan',
//     'Murree, Pakistan',
//     'Wah Cantonment, Pakistan',
//     'Islamabad, Pakistan'
//   ];

//   // Launch and success transition properties
//   isLaunching = false;
//   isSuccess = false;
//   currentLaunchStep = '';
//   launchSteps = [
//     'Profile',
//     'Preferences',
//     'Skills', 
//     'Application'
//   ];
//   currentLaunchStepIndex = 0;

//   // Confetti animation
//   confettiPieces: Array<{id: number, left: number, animationDelay: number, color: string}> = [];

//   ngOnInit(): void {
//     if (this.jobTitle) {
//       this.formData.jobTitle = this.jobTitle;
//     }
//   }

//   removeIndustry(tag: string): void {
//     this.selectedIndustries = this.selectedIndustries.filter(t => t !== tag);
//   }

//   removeSkill(tag: string): void {
//     this.selectedSkills = this.selectedSkills.filter(t => t !== tag);
//   }

//   removeLocation(tag: string): void {
//     this.selectedLocations = this.selectedLocations.filter(t => t !== tag);
//   }

//   addIndustry(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedIndustries.includes(value)) {
//       this.selectedIndustries.push(value);
//       event.target.value = '';
//     }
//   }

//   addSkill(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedSkills.includes(value)) {
//       this.selectedSkills.push(value);
//       event.target.value = '';
//     }
//   }

//   addLocation(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedLocations.includes(value)) {
//       this.selectedLocations.push(value);
//       event.target.value = '';
//     }
//   }

//   onSubmit(): void {
//     // Handle form submission
//     console.log('Form submitted:', this.formData);
//   }

//   onFileUpload(event: any): void {
//     // Handle file upload
//     console.log('File upload:', event);
//   }

//   onViewResume(): void {
//     // Handle resume view
//     console.log('View resume');
//   }

//   onUploadResume(): void {
//     // Handle resume upload
//     console.log('Upload resume');
//   }

//   onCreateResume(): void {
//     // Handle resume creation
//     console.log('Create resume');
//   }

//   onToggleDarkMode(): void {
//     // Handle dark mode toggle
//     console.log('Toggle dark mode');
//   }

//   onLaunchNow(): void {
//     this.startLaunchProcess();
//   }

//   startLaunchProcess() {
//     this.isLaunching = true;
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
//           this.generateConfetti();
//         }, 1000);
//       }
//     }, 800);
//   }

//   generateConfetti() {
//     this.confettiPieces = [];
//     for (let i = 0; i < 50; i++) {
//       this.confettiPieces.push({
//         id: i,
//         left: Math.random() * 100,
//         animationDelay: Math.random() * 3,
//         color: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)]
//       });
//     }
//   }

//   onNext() {
//     this.backToHome.emit();
//   }
// }

import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-smart-application',
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss', './enhanced-animations.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class CreateSmartApplicationComponent implements OnInit {
  @Input() jobTitle: string = '';
  @Output() backToHome = new EventEmitter<void>();

  // Time dropdown sources
  hours: string[] = Array.from({ length: 12 }, (_, i) => `${i + 1}`.padStart(2, '0'));
  minutes: string[] = ['00', '15', '30', '45'];
  meridiem: Array<'AM' | 'PM'> = ['AM', 'PM'];

  // From / To time (12h clock, per screenshots)
  fromTime = { hour: '09', minute: '00', meridiem: 'AM' as 'AM' | 'PM' };
  toTime = { hour: '06', minute: '00', meridiem: 'PM' as 'AM' | 'PM' };

  // Form data
  formData = {
    jobTitle: 'Chief Software Engineer',
    educationLevel: "Bachelor's Degree",
    experienceLevel: '5+ years',
    fromSalary: 80000,
    toSalary: 150000,
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    },
    workplaceTypes: {
      onsite: false,
      remote: true,
      hybrid: true
    },
    activateSmart: true,
    coverLetter: `As a highly experienced and results-oriented software engineering leader, I am eager to contribute my expertise to a forward-thinking organization. With a proven track record of architecting and delivering complex, scalable software solutions, I am confident in my ability to lead and mentor high-performing engineering teams. My deep understanding of software development methodologies, coupled with my passion for innovation, enables me to drive technical excellence and deliver exceptional business outcomes. I am particularly adept at fostering a collaborative and supportive environment where engineers can thrive and reach their full potential. My experience in [mention specific technologies and industries from previous roles] aligns perfectly with the requirements of this position, and I am excited to leverage my skills and knowledge to contribute to your company's success. I am committed to building robust, reliable, and secure software systems that meet the evolving needs of your customers and stakeholders. I am confident that my leadership and technical skills will make a significant impact on your organization.`,
    selectedResume: 'resume-13.pdf'
  };

  // Pills (exact from screenshots)
  selectedIndustries: string[] = [
    'Software Development',
    'Information Technology',
    'E-commerce',
    'Telecommunications',
    'Financial Services'
  ];

  selectedSkills: string[] = [
    'DevOps',
    'Software Architecture',
    'Microservices',
    'Cloud Computing',
    'Database Management',
    'Code Review',
    'Project Management',
    'Technical Documentation',
    'Risk Management',
    'Strategic Planning',
    'Communication',
    'Problem-Solving',
    'agile development',
    'Software Development Life Cycle (SDLC)',
    'System Design',
    'Leadership',
    'Team Management',
    'Mentoring',
    'Budget Management',
    'Performance Optimization'
  ];

  selectedLocations: string[] = [
    'Rawalpindi, Pakistan',
    'Islamabad, Pakistan',
    'Taxila, Pakistan',
    'Murree, Pakistan',
    'Wah Cantonment, Pakistan',
    'Islamabad, Pakistan'
  ];

  // Launch and success transition properties
  isLaunching = false;
  isSuccess = false;
  currentLaunchStep = '';
  launchSteps = [
    'Profile',
    'Preferences',
    'Skills', 
    'Application'
  ];
  currentLaunchStepIndex = 0;

  // Enhanced animation properties
  particles: Array<{id: number, left: number, top: number, delay: number, duration: number, color: string}> = [];
  floatingConfetti: Array<{id: number, left: number, delay: number, duration: number, color: string}> = [];

  ngOnInit(): void {
    if (this.jobTitle) {
      this.formData.jobTitle = this.jobTitle;
    }
  }

  removeIndustry(tag: string): void {
    this.selectedIndustries = this.selectedIndustries.filter(t => t !== tag);
  }

  removeSkill(tag: string): void {
    this.selectedSkills = this.selectedSkills.filter(t => t !== tag);
  }

  removeLocation(tag: string): void {
    this.selectedLocations = this.selectedLocations.filter(t => t !== tag);
  }

  addIndustry(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      event.target.value = '';
    }
  }

  addSkill(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      event.target.value = '';
    }
  }

  addLocation(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
      event.target.value = '';
    }
  }

  onSubmit(): void {
    // Handle form submission
    console.log('Form submitted:', this.formData);
  }

  onFileUpload(event: any): void {
    // Handle file upload
    console.log('File upload:', event);
  }

  onViewResume(): void {
    // Handle resume view
    console.log('View resume');
  }

  onUploadResume(): void {
    // Handle resume upload
    console.log('Upload resume');
  }

  onCreateResume(): void {
    // Handle resume creation
    console.log('Create resume');
  }

  onToggleDarkMode(): void {
    // Handle dark mode toggle
    console.log('Toggle dark mode');
  }

  onLaunchNow(): void {
    this.startLaunchProcess();
  }

  startLaunchProcess() {
    this.isLaunching = true;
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
          this.generateConfetti();
        }, 800);
      }
    }, 1000);
  }

  generateConfetti() {
    // Generate background particles
    this.particles = [];
    const particleColors = [
      '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', 
      '#ff9ff3', '#ff7675', '#74b9ff', '#a29bfe', '#fd79a8',
      '#00b894', '#fdcb6e', '#e17055', '#6c5ce7', '#fd79a8'
    ];
    
    for (let i = 0; i < 120; i++) {
      this.particles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
        color: particleColors[Math.floor(Math.random() * particleColors.length)]
      });
    }
    
    // Generate floating confetti
    this.floatingConfetti = [];
    const confettiColors = [
      '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', 
      '#ff9ff3', '#ff7675', '#74b9ff', '#a29bfe', '#fd79a8',
      '#00b894', '#fdcb6e', '#e17055', '#6c5ce7', '#fd79a8'
    ];
    
    for (let i = 0; i < 100; i++) {
      this.floatingConfetti.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 3,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)]
      });
    }
  }

  onNext() {
    this.backToHome.emit();
  }
}
