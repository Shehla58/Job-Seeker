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

  // Form data
  formData = {
    jobTitle: '',
    coverLetter: '',
    educationLevel: 'Bachelor\'s Degree',
    experienceLevel: '2+ years',
    fromSalary: 50000,
    toSalary: 80000,
    selectedResume: 'Software Engineer Resume',
    activateSmart: true,
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    },
    workplaceTypes: {
      onsite: true,
      remote: true,
      hybrid: false
    }
  };

  // Time selections
  hours = Array.from({length: 12}, (_, i) => i + 1);
  minutes = Array.from({length: 60}, (_, i) => i);
  meridiem = ['AM', 'PM'];
  
  fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
  toTime = { hour: 5, minute: 0, meridiem: 'PM' };

  // Selected tags
  selectedIndustries: string[] = [];
  selectedSkills: string[] = [];
  selectedLocations: string[] = [];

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

  // Success screen animations
  particles = Array.from({length: 20}, (_, i) => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
    color: ['#3f9cff', '#22c55e', '#ff5370', '#ffa726'][Math.floor(Math.random() * 4)]
  }));

  floatingConfetti = Array.from({length: 15}, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 3,
    color: ['#3f9cff', '#22c55e', '#ff5370', '#ffa726'][Math.floor(Math.random() * 4)]
  }));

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
    this.startLoadingTransition();
  }

  onNext() {
    // Navigate to generate-smart-application component
    console.log('Next clicked - navigating to generate-smart-application');
    // Emit event or use router to navigate to next component
    this.nextClicked.emit();
  }

  // Transition methods - EXACT timing from video
  startLoadingTransition() {
    this.isLoadingTransition = true;
    this.currentLoadingStep = this.loadingSteps[0];
    
    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < this.loadingSteps.length) {
        this.currentLoadingStep = this.loadingSteps[stepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isLoadingTransition = false;
          this.isLaunching = true;
          this.startLaunchProcess();
        }, 1000);
      }
    }, 1500); // EXACT timing from video
  }

  startLaunchProcess() {
    this.isLaunching = true;
    this.currentLaunchStepIndex = 0;
    
    const interval = setInterval(() => {
      this.currentLaunchStepIndex++;
      if (this.currentLaunchStepIndex >= this.launchSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          this.isLaunching = false;
          this.isSuccess = true;
        }, 1000);
      }
    }, 2000); // EXACT timing from video
  }
}
