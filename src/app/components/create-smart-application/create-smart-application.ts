import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-create-smart-application',
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss']
})
export class CreateSmartApplicationComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Form data
  formData = {
    jobTitle: '',
    educationLevel: 'Bachelor\'s Degree',
    experienceLevel: '1+ years',
    fromSalary: 30000,
    toSalary: 80000,
    coverLetter: '',
    selectedResume: 'Software Developer Resume.pdf',
    activateSmart: true,
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    },
    workplaceTypes: {
      onsite: false,
      remote: true,
      hybrid: false
    }
  };

  // Tag arrays
  selectedIndustries: string[] = [];
  selectedSkills: string[] = [];
  selectedLocations: string[] = [];

  // Time options
  hours = Array.from({length: 12}, (_, i) => i + 1);
  minutes = Array.from({length: 60}, (_, i) => i);
  meridiem = ['AM', 'PM'];

  fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
  toTime = { hour: 5, minute: 0, meridiem: 'PM' };

  // Transition states
  isLaunching = false;
  isSuccess = false;
  isLoadingTransition = false;

  // Launch transition
  launchSteps = ['Smart Application', 'Profile Setup', 'Preferences', 'Activation'];
  currentLaunchStepIndex = 0;
  currentLaunchStep = this.launchSteps[0];

  // Loading transition
  loadingSteps = ['Loading Preferences', 'Loading Skills', 'Loading Resumes', 'Loading Smart App'];
  currentLoadingStepIndex = 0;
  currentLoadingStep = this.loadingSteps[0];

  // Success screen particles
  particles = Array.from({length: 20}, (_, i) => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 2,
    color: ['#3f9cff', '#22c55e', '#ff5370', '#ffa726'][Math.floor(Math.random() * 4)]
  }));

  floatingConfetti = Array.from({length: 15}, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 4 + Math.random() * 3,
    color: ['#3f9cff', '#22c55e', '#ff5370', '#ffa726', '#ab47bc'][Math.floor(Math.random() * 5)]
  }));

  constructor(private router: Router) {}

  ngOnInit() {
    // Initialize any necessary setup
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Tag management methods
  addIndustry(event: any) {
    const value = event.target.value.trim();
    if (value && !this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      event.target.value = '';
    }
  }

  addIndustryFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value && !this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      input.value = '';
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

  addSkillFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value && !this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      input.value = '';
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

  addLocationFromButton(event: any) {
    const input = event.target.parentElement.querySelector('input');
    const value = input.value.trim();
    if (value && !this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
      input.value = '';
    }
  }

  removeLocation(location: string) {
    this.selectedLocations = this.selectedLocations.filter(l => l !== location);
  }

  // Action methods
  onUploadResume() {
    console.log('Upload Resume clicked');
  }

  onCreateResume() {
    console.log('Create Resume clicked');
  }

  onViewResume() {
    console.log('View Resume clicked');
  }

  // Launch transition
  onLaunchNow() {
    this.isLaunching = true;
    this.startLaunchProcess();
  }

  private startLaunchProcess() {
    let stepIndex = 0;
    const interval = setInterval(() => {
      this.currentLaunchStepIndex = stepIndex;
      this.currentLaunchStep = this.launchSteps[stepIndex];
      
      stepIndex++;
      
      if (stepIndex >= this.launchSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          this.isLaunching = false;
          this.isSuccess = true;
        }, 1000);
      }
    }, 800);
  }

  // Success to loading transition
  onNext() {
    this.isSuccess = false;
    this.isLoadingTransition = true;
    this.startLoadingTransition();
  }

  private startLoadingTransition() {
    let stepIndex = 0;
    const interval = setInterval(() => {
      this.currentLoadingStepIndex = stepIndex;
      this.currentLoadingStep = this.loadingSteps[stepIndex];
      
      stepIndex++;
      
      if (stepIndex >= this.loadingSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          this.isLoadingTransition = false;
          // Navigate to generate-smart-application
          this.router.navigate(['/req/generate-smart-application']);
        }, 1000);
      }
    }, 1000);
  }
}
