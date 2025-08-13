import { Component, OnInit, OnDestroy, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-create-smart-application',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss']
})
export class CreateSmartApplicationComponent implements OnInit, OnDestroy {
  @Input() jobTitle: string = '';
  @Output() nextClicked = new EventEmitter<void>();

  // Form data - EXACT from images
  formData = {
    jobTitle: 'Chief Software Engineer',
    coverLetter: 'As a highly experienced and results-oriented software engineering leader, I am eager to contribute my expertise to a forward-thinking organization. With a proven track record of architecting and delivering complex, scalable software solutions, I am confident in my ability to lead and mentor high-performing engineering teams. My deep understanding of software development methodologies, coupled with passion for innovation, enables me to drive technical excellence and deliver exceptional business outcomes. I am particularly adept at fostering a collaborative and supportive environment where engineers can thrive and reach their full potential.',
    educationLevel: 'Bachelor\'s Degree',
    experienceLevel: '5+ years',
    fromSalary: 80000,
    toSalary: 150000,
    selectedResume: 'resume-13.pdf',
    activateSmart: true,
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    },
    workplaceTypes: {
      onsite: true,
      remote: false,
      hybrid: false
    }
  };

  // Time selections
  hours = Array.from({length: 12}, (_, i) => i + 1);
  minutes = Array.from({length: 60}, (_, i) => i);
  meridiem = ['AM', 'PM'];
  
  fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
  toTime = { hour: 6, minute: 0, meridiem: 'PM' };

  // Selected tags - EXACT from images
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
    'Wah Cantonment, Pakistan'
  ];

  // Transition states
  isLoadingTransition = false;
  isLaunching = false;
  isSuccess = false;
  
  currentLoadingStep = '';
  currentLaunchStepIndex = 0;
  
  loadingSteps = [
    'Loading Preferences',
    'Loading Skills',
    'Loading Status',
    'Loading Resumes'
  ];
  
  launchSteps = [
    'Initializing Application',
    'Processing Preferences',
    'Matching Skills',
    'Finalizing Setup'
  ];



  // RxJS cleanup
  private destroy$ = new Subject<void>();
  public industryInput$ = new Subject<string>();
  public skillInput$ = new Subject<string>();
  public locationInput$ = new Subject<string>();

  constructor() {
    this.setupDebouncing();
  }

  ngOnInit() {
    // Initialize with default values or use the input jobTitle
    this.formData.jobTitle = this.jobTitle || 'Software Engineer';
    this.formData.coverLetter = 'I am a passionate and results-driven professional with extensive experience in software development. My expertise includes modern web technologies, agile methodologies, and a proven track record of delivering high-quality solutions that drive business value.';
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupDebouncing() {
    this.industryInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value.trim()) {
        this.addIndustryFromValue(value.trim());
        // Clear the input field after adding the industry
        const industryInput = document.getElementById('industry') as HTMLInputElement;
        if (industryInput) {
          industryInput.value = '';
        }
      }
    });

    this.skillInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value.trim()) {
        this.addSkillFromValue(value.trim());
        // Clear the input field after adding the skill
        const skillInput = document.getElementById('skills') as HTMLInputElement;
        if (skillInput) {
          skillInput.value = '';
        }
      }
    });

    this.locationInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (value.trim()) {
        this.addLocationFromValue(value.trim());
        // Clear the input field after adding the location
        const locationInput = document.getElementById('location') as HTMLInputElement;
        if (locationInput) {
          locationInput.value = '';
        }
      }
    });
  }

  // Tag management methods
  addIndustry(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addIndustryFromValue(value);
      event.target.value = '';
    }
  }

  onIndustryInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.industryInput$.next(target.value);
    }
  }

  onSkillInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.skillInput$.next(target.value);
    }
  }

  onLocationInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.locationInput$.next(target.value);
    }
  }

  addIndustryFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value) {
      this.addIndustryFromValue(value);
      input.value = '';
    }
  }

  addIndustryFromValue(value: string) {
    if (!this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
    }
  }

  removeIndustry(industry: string) {
    this.selectedIndustries = this.selectedIndustries.filter(i => i !== industry);
  }

  addSkill(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addSkillFromValue(value);
      event.target.value = '';
    }
  }

  addSkillFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value) {
      this.addSkillFromValue(value);
      input.value = '';
    }
  }

  addSkillFromValue(value: string) {
    if (!this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
    }
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
  }

  addLocation(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addLocationFromValue(value);
      event.target.value = '';
    }
  }

  addLocationFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value) {
      this.addLocationFromValue(value);
      input.value = '';
    }
  }

  addLocationFromValue(value: string) {
    if (!this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
    }
  }

  removeLocation(location: string) {
    this.selectedLocations = this.selectedLocations.filter(l => l !== location);
  }

  // Action methods
  onUploadResume() {
    console.log('Upload resume clicked');
  }

  onCreateResume() {
    console.log('Create resume clicked');
  }

  onViewResume() {
    console.log('View resume clicked');
  }

  onLaunchNow() {
    console.log('Launch Now clicked - starting transition');
    this.startLoadingTransition();
  }

  onNext() {
    // Start transition before navigating to generate-smart-application
    console.log('Next clicked - starting transition to generate-smart-application');
    this.startNextTransition();
  }

  startNextTransition() {
    // Hide success screen and show loading transition
    this.isSuccess = false;
    this.isLoadingTransition = true;
    this.currentLoadingStep = 'Loading Resumes';
    
    // Simulate loading transition like in video
    setTimeout(() => {
      this.currentLoadingStep = 'Processing Applications';
    }, 1500);
    
    setTimeout(() => {
      this.currentLoadingStep = 'Matching Opportunities';
    }, 3000);
    
    setTimeout(() => {
      this.currentLoadingStep = 'Finalizing Setup';
    }, 4500);
    
    // After transition, emit event to navigate
    setTimeout(() => {
      this.isLoadingTransition = false;
      this.nextClicked.emit();
    }, 6000);
  }

  // Transition methods - EXACT timing from video
  startLoadingTransition() {
    console.log('startLoadingTransition called');
    this.isLoadingTransition = true;
    this.currentLoadingStep = this.loadingSteps[0];
    console.log('isLoadingTransition set to:', this.isLoadingTransition);
    console.log('currentLoadingStep set to:', this.currentLoadingStep);
    
    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < this.loadingSteps.length) {
        this.currentLoadingStep = this.loadingSteps[stepIndex];
        console.log('Loading step updated to:', this.currentLoadingStep);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          console.log('Loading complete, starting launch process');
          this.isLoadingTransition = false;
          this.isLaunching = true;
          this.startLaunchProcess();
        }, 1000);
      }
    }, 1500); // EXACT timing from video
  }

  startLaunchProcess() {
    console.log('startLaunchProcess called');
    this.isLaunching = true;
    this.currentLaunchStepIndex = 0;
    console.log('isLaunching set to:', this.isLaunching);
    
    const interval = setInterval(() => {
      this.currentLaunchStepIndex++;
      console.log('Launch step index:', this.currentLaunchStepIndex);
      if (this.currentLaunchStepIndex >= this.launchSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          console.log('Launch complete, showing success screen');
          this.isLaunching = false;
          this.isSuccess = true;
        }, 1000);
      }
    }, 2000); // EXACT timing from video
  }
}
