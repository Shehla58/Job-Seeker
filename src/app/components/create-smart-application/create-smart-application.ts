import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-create-smart-application',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss']
})
export class CreateSmartApplicationComponent implements OnInit, OnDestroy {
  @Input() jobTitle: string = '';
  @Output() backToHome = new EventEmitter<void>();

  // Debouncing subjects
  private destroy$ = new Subject<void>();
  private industryInput$ = new Subject<string>();
  private skillInput$ = new Subject<string>();
  private locationInput$ = new Subject<string>();

  // Form data
  formData = {
    jobTitle: '',
    educationLevel: 'Bachelor\'s Degree',
    experienceLevel: '5+ years',
    fromSalary: 80000,
    toSalary: 150000,
    activateSmart: true,
    coverLetter: '',
    selectedResume: 'resume-13.pdf',
    workplaceTypes: {
      onsite: true,
      remote: true,
      hybrid: true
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

  // Selected tags with initial data from image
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
    'Budget Management',
    'Performance Optimization'
  ];
  
  selectedLocations: string[] = [
    'Rawalpindi, Pakistan',
    'Islamabad, Pakistan',
    'Taxila, Pakistan',
    'Murree, Pakistan',
    'Wah Cantonment, Pakistan'
  ];

  // Cover letter typing text
  coverLetterText = `As a passionate and results-driven software developer with over 5 years of experience in full-stack development, I am excited to bring my expertise in modern technologies and proven track record of delivering high-quality solutions to your team.

My experience spans across multiple domains including e-commerce, fintech, and enterprise applications, where I've successfully led development teams and delivered projects that have significantly improved business processes and user experiences.

I am particularly drawn to opportunities that allow me to work with cutting-edge technologies and contribute to innovative solutions that make a real impact. My strong foundation in software architecture, combined with my ability to quickly adapt to new technologies, makes me an ideal candidate for dynamic and fast-paced environments.

I am confident that my technical skills, leadership experience, and passion for creating exceptional user experiences would be valuable assets to your organization. I look forward to discussing how I can contribute to your team's success.`;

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
    'Loading Resumes',
    'Loading Smart App'
  ];

  // Success animation
  particles: any[] = [];
  floatingConfetti: any[] = [];

  constructor(private router: Router) {
    this.generateParticles();
    this.generateConfetti();
    this.setupDebouncing();
  }

  ngOnInit() {
    this.formData.jobTitle = this.jobTitle;
    this.formData.coverLetter = this.coverLetterText;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Setup debouncing for input fields
  private setupDebouncing() {
    // Industry input debouncing
    this.industryInput$
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe(value => {
        if (value.trim() && !this.selectedIndustries.includes(value.trim())) {
          this.selectedIndustries.push(value.trim());
        }
      });

    // Skill input debouncing
    this.skillInput$
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe(value => {
        if (value.trim() && !this.selectedSkills.includes(value.trim())) {
          this.selectedSkills.push(value.trim());
        }
      });

    // Location input debouncing
    this.locationInput$
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe(value => {
        if (value.trim() && !this.selectedLocations.includes(value.trim())) {
          this.selectedLocations.push(value.trim());
        }
      });
  }

  // Enhanced tag management with debouncing
  addIndustry(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.industryInput$.next(value);
      event.target.value = '';
    }
  }

  addIndustryFromButton(event: any) {
    const input = event.target.previousElementSibling;
    const value = input.value.trim();
    if (value) {
      this.industryInput$.next(value);
      input.value = '';
    }
  }

  removeIndustry(industry: string) {
    this.selectedIndustries = this.selectedIndustries.filter(i => i !== industry);
  }

  addSkill(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.skillInput$.next(value);
      event.target.value = '';
    }
  }

  addSkillFromButton(event: any) {
    const input = event.target.previousElementSibling;
    const value = input.value.trim();
    if (value) {
      this.skillInput$.next(value);
      input.value = '';
    }
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
  }

  addLocation(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.locationInput$.next(value);
      event.target.value = '';
    }
  }

  addLocationFromButton(event: any) {
    const input = event.target.previousElementSibling;
    const value = input.value.trim();
    if (value) {
      this.locationInput$.next(value);
      input.value = '';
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
    }, 2000);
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
