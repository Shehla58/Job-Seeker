import { Component, OnInit, OnDestroy, Output, EventEmitter, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil, switchMap } from 'rxjs/operators';
import { SmartApplicationResponse, SmartApplicationService, SearchResult } from '../../services/smart-application.service';
import { SmartApplicationDataService, SmartApplicationFormData } from '../../services/smart-application-data.service';

@Component({
  selector: 'app-create-smart-application',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss']
})
export class CreateSmartApplicationComponent implements OnInit, OnDestroy {
  @Input() jobTitle: string = '';
  @Input() smartApplicationData: SmartApplicationResponse | null = null;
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
      internship: true
    },
    workplaceTypes: {
      onsite: false,
      remote: true,
      hybrid: true
    }
  };

  // Input field values for ngModel
  industryInputValue: string = '';
  skillsInputValue: string = '';
  locationInputValue: string = '';

  // Selected tags - EXACT from images
  // Default values for fallback
  defaultIndustries: string[] = [
    'Software Development',
    'Information Technology',
    'E-commerce',
    'Telecommunications',
    'Financial Services'
  ];
  defaultSkills: string[] = [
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
  defaultLocations: string[] = [
    'Rawalpindi, Pakistan',
    'Islamabad, Pakistan',
    'Taxila, Pakistan',
    'Murree, Pakistan',
    'Wah Cantonment, Pakistan'
  ];

  // Selected values (will be populated with API + defaults)
  selectedIndustries: string[] = [];
  selectedSkills: string[] = [];
  selectedLocations: string[] = [];
  
  // Time selections
  hours = Array.from({length: 12}, (_, i) => i + 1);
  minutes = Array.from({length: 60}, (_, i) => i);
  meridiem = ['AM', 'PM'];
  
  fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
  toTime = { hour: 6, minute: 0, meridiem: 'PM' };

  // Search suggestions
  industrySuggestions: SearchResult[] = [];
  skillSuggestions: SearchResult[] = [];
  locationSuggestions: SearchResult[] = [];
  
  // Show/hide suggestions
  showIndustrySuggestions = false;
  showSkillSuggestions = false;
  showLocationSuggestions = false;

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

  constructor(
    private smartApplicationDataService: SmartApplicationDataService,
    private smartApplicationService: SmartApplicationService,
    private cdr: ChangeDetectorRef
  ) {
    this.setupDebouncing();
  }

  ngOnInit() {
    // Initialize with default values or use the input jobTitle
    this.formData.jobTitle = this.jobTitle || 'Chief Software Engineer';
    this.formData.coverLetter = 'I am a passionate and results-driven professional with extensive experience in software development. My expertise includes modern web technologies, agile methodologies, and a proven track record of delivering high-quality solutions that drive business value.';

    // Initialize selected arrays with default values
    this.selectedIndustries = [...this.defaultIndustries];
    this.selectedSkills = [...this.defaultSkills];
    this.selectedLocations = [...this.defaultLocations];

    console.log('🔄 Initial form data with defaults:', {
      jobTitle: this.formData.jobTitle,
      industries: this.selectedIndustries,
      skills: this.selectedSkills,
      locations: this.selectedLocations
    });

    // Populate form data from API response if available
    if (this.smartApplicationData?.result) {
      console.log('Populating form with API data:', this.smartApplicationData.result);
      
      const data = this.smartApplicationData.result;
      
      // Update form data
      this.formData.jobTitle = data.jobTitle || 'Chief Software Engineer';
      
      // Handle cover letter - use API data if available, otherwise keep default
      if (data.coverLetter && data.coverLetter.trim()) {
        this.formData.coverLetter = data.coverLetter;
        console.log('📡 API Cover Letter:', data.coverLetter);
      } else {
        console.log('📡 No API cover letter, using default');
      }
      
      this.formData.fromSalary = data.salaryFrom || 80000;
      this.formData.toSalary = data.salaryTo || 150000;
      
      // Update time selections
      this.fromTime = this.parseTimeString(data.timingFrom);
      this.toTime = this.parseTimeString(data.timingTo);
      
      // Combine API data with defaults for industries
      if (data.smartApplicationIndustries && data.smartApplicationIndustries.length > 0) {
        const apiIndustries = data.smartApplicationIndustries.map(industry => industry.name);
        console.log('📡 API Industries:', apiIndustries);
        
        // Start with API industries, then add defaults that aren't already included
        this.selectedIndustries = [...apiIndustries];
        this.defaultIndustries.forEach(industry => {
          if (!this.selectedIndustries.includes(industry)) {
            this.selectedIndustries.push(industry);
          }
        });
        console.log('✅ Combined Industries:', this.selectedIndustries);
      }
      // Otherwise keep the default industries (5 items as shown in image)
      
      // Combine API data with defaults for skills
      if (data.smartApplicationSkills && data.smartApplicationSkills.length > 0) {
        const apiSkills = data.smartApplicationSkills.map(skill => skill.name);
        console.log('📡 API Skills:', apiSkills);
        
        // Start with API skills, then add defaults that aren't already included
        this.selectedSkills = [...apiSkills];
        this.defaultSkills.forEach(skill => {
          if (!this.selectedSkills.includes(skill)) {
            this.selectedSkills.push(skill);
          }
        });
        console.log('✅ Combined Skills:', this.selectedSkills);
      }
      // Otherwise keep the default skills (20 items as shown in image)
      
      // Combine API data with defaults for locations
      if (data.smartApplicationLocations && data.smartApplicationLocations.length > 0) {
        const apiLocations = data.smartApplicationLocations.map(location => location.name);
        console.log('📡 API Locations:', apiLocations);
        
        // Start with API locations, then add defaults that aren't already included
        this.selectedLocations = [...apiLocations];
        this.defaultLocations.forEach(location => {
          if (!this.selectedLocations.includes(location)) {
            this.selectedLocations.push(location);
          }
        });
        console.log('✅ Combined Locations:', this.selectedLocations);
      }
      // Otherwise keep the default locations (5 items as shown in image)
      
      // Update job types
      this.formData.jobTypes = {
        fullTime: data.smartApplicationJobTypes?.includes('Full-time') ?? true,
        partTime: data.smartApplicationJobTypes?.includes('Part-time') ?? false,
        contract: data.smartApplicationJobTypes?.includes('Contract') ?? false,
        internship: data.smartApplicationJobTypes?.includes('Internship') ?? false
      };
      
      // Update workplace types
      this.formData.workplaceTypes = {
        onsite: data.smartApplicationWorkplaceTypes?.includes('On-site') ?? false,
        remote: data.smartApplicationWorkplaceTypes?.includes('Remote') ?? true,
        hybrid: data.smartApplicationWorkplaceTypes?.includes('Hybrid') ?? true
      };
      
      console.log('Form data updated with API response');
    }
    
    console.log('✅ Final form data:', {
      jobTitle: this.formData.jobTitle,
      coverLetter: this.formData.coverLetter,
      industries: this.selectedIndustries,
      skills: this.selectedSkills,
      locations: this.selectedLocations
    });
  }

  /**
   * Parse time string (e.g., "9:00 AM") to time object
   */
  private parseTimeString(timeString: string): { hour: number, minute: number, meridiem: string } {
    const match = timeString.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (match) {
      return {
        hour: parseInt(match[1]),
        minute: parseInt(match[2]),
        meridiem: match[3].toUpperCase()
      };
    }
    return { hour: 9, minute: 0, meridiem: 'AM' };
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupDebouncing() {
    // Industry search with API
    this.industryInput$.pipe(
      debounceTime(500), // Wait 500ms after user stops typing
      switchMap(query => {
        if (query.trim().length >= 2) {
          console.log('🔍 Searching industries for:', query);
          return this.smartApplicationService.searchIndustries(query);
        } else {
          this.industrySuggestions = [];
          this.showIndustrySuggestions = false;
          return [];
        }
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (results) => {
        this.industrySuggestions = results;
        this.showIndustrySuggestions = results.length > 0;
        console.log('✅ Industry search results:', results);
      },
      error: (error) => {
        console.error('❌ Industry search error:', error);
        this.industrySuggestions = [];
        this.showIndustrySuggestions = false;
      }
    });

    // Skills search with API
    this.skillInput$.pipe(
      debounceTime(500), // Wait 500ms after user stops typing
      switchMap(query => {
        if (query.trim().length >= 2) {
          console.log('🔍 Searching skills for:', query);
          return this.smartApplicationService.searchSkills(query);
        } else {
          this.skillSuggestions = [];
          this.showSkillSuggestions = false;
          return [];
        }
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (results) => {
        this.skillSuggestions = results;
        this.showSkillSuggestions = results.length > 0;
        console.log('✅ Skills search results:', results);
      },
      error: (error) => {
        console.error('❌ Skills search error:', error);
        this.skillSuggestions = [];
        this.showSkillSuggestions = false;
      }
    });

    // Locations search with API
    this.locationInput$.pipe(
      debounceTime(500), // Wait 500ms after user stops typing
      switchMap(query => {
        if (query.trim().length >= 2) {
          console.log('🔍 Searching locations for:', query);
          return this.smartApplicationService.searchLocations(query);
        } else {
          this.locationSuggestions = [];
          this.showLocationSuggestions = false;
          return [];
        }
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (results) => {
        this.locationSuggestions = results;
        this.showLocationSuggestions = results.length > 0;
        console.log('✅ Locations search results:', results);
      },
      error: (error) => {
        console.error('❌ Locations search error:', error);
        this.locationSuggestions = [];
        this.showLocationSuggestions = false;
      }
    });
  }

  // Suggestion click handlers
  onIndustrySuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Industry suggestion clicked:', suggestion);
    console.log('📊 Before adding - selectedIndustries:', this.selectedIndustries);
    console.log('📝 Current industry input value:', this.industryInputValue);
    
    // Update input field FIRST using ngModel property
    this.industryInputValue = suggestion.name;
    console.log('✅ Industry input field updated with:', suggestion.name);
    console.log('🔍 Input field value after update:', this.industryInputValue);
    
    // Add to selected industries
    this.addIndustryFromValue(suggestion.name);
    console.log('📊 After adding - selectedIndustries:', this.selectedIndustries);
    
    // Hide suggestions
    this.showIndustrySuggestions = false;
    this.industrySuggestions = [];
    
    // Force change detection immediately
    this.cdr.detectChanges();
    console.log('🔄 Change detection triggered for industry');
  }

  onSkillSuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Skill suggestion clicked:', suggestion);
    console.log('📊 Before adding - selectedSkills:', this.selectedSkills);
    console.log('📝 Current skills input value:', this.skillsInputValue);
    
    // Update input field FIRST using ngModel property
    this.skillsInputValue = suggestion.name;
    console.log('✅ Skills input field updated with:', suggestion.name);
    console.log('🔍 Input field value after update:', this.skillsInputValue);
    
    // Add to selected skills
    this.addSkillFromValue(suggestion.name);
    console.log('📊 After adding - selectedSkills:', this.selectedSkills);
    
    // Hide suggestions
    this.showSkillSuggestions = false;
    this.skillSuggestions = [];
    
    // Force change detection immediately
    this.cdr.detectChanges();
    console.log('🔄 Change detection triggered for skills');
  }

  onLocationSuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Location suggestion clicked:', suggestion);
    console.log('📊 Before adding - selectedLocations:', this.selectedLocations);
    console.log('📝 Current location input value:', this.locationInputValue);
    
    // Update input field FIRST using ngModel property
    this.locationInputValue = suggestion.name;
    console.log('✅ Location input field updated with:', suggestion.name);
    console.log('🔍 Input field value after update:', this.locationInputValue);
    
    // Add to selected locations
    this.addLocationFromValue(suggestion.name);
    console.log('📊 After adding - selectedLocations:', this.selectedLocations);
    
    // Hide suggestions
    this.showLocationSuggestions = false;
    this.locationSuggestions = [];
    
    // Force change detection immediately
    this.cdr.detectChanges();
    console.log('🔄 Change detection triggered for location');
  }

  // Hide suggestions when clicking outside
  onInputBlur() {
    setTimeout(() => {
      this.showIndustrySuggestions = false;
      this.showSkillSuggestions = false;
      this.showLocationSuggestions = false;
    }, 200);
  }

  // Tag management methods
  addIndustry(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addIndustryFromValue(value);
      this.industryInputValue = '';
    }
  }

  onIndustryInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.industryInputValue = target.value;
      this.industryInput$.next(target.value);
    }
  }

  onSkillInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.skillsInputValue = target.value;
      this.skillInput$.next(target.value);
    }
  }

  onLocationInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.locationInputValue = target.value;
      this.locationInput$.next(target.value);
    }
  }

  addIndustryFromButton(event: any) {
    const value = this.industryInputValue.trim();
    if (value) {
      this.addIndustryFromValue(value);
      this.industryInputValue = '';
      console.log('Industry added via + button:', value);
    }
  }

  addIndustryFromValue(value: string) {
    if (!this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      console.log('Industry added:', value);
      console.log('Updated industries:', this.selectedIndustries);
    }
  }

  removeIndustry(industry: string) {
    this.selectedIndustries = this.selectedIndustries.filter(i => i !== industry);
    console.log('Industry removed:', industry);
    console.log('Updated industries:', this.selectedIndustries);
  }

  addSkill(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addSkillFromValue(value);
      this.skillsInputValue = '';
    }
  }

  addSkillFromButton(event: any) {
    const value = this.skillsInputValue.trim();
    if (value) {
      this.addSkillFromValue(value);
      this.skillsInputValue = '';
      console.log('Skill added via + button:', value);
    }
  }

  addSkillFromValue(value: string) {
    if (!this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      console.log('Skill added:', value);
      console.log('Updated skills:', this.selectedSkills);
    }
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
    console.log('Skill removed:', skill);
    console.log('Updated skills:', this.selectedSkills);
  }

  addLocation(event: any) {
    const value = event.target.value.trim();
    if (value) {
      this.addLocationFromValue(value);
      this.locationInputValue = '';
    }
  }

  addLocationFromButton(event: any) {
    const value = this.locationInputValue.trim();
    if (value) {
      this.addLocationFromValue(value);
      this.locationInputValue = '';
      console.log('Location added via + button:', value);
    }
  }

  addLocationFromValue(value: string) {
    if (!this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
      console.log('Location added:', value);
      console.log('Updated locations:', this.selectedLocations);
    }
  }

  removeLocation(location: string) {
    this.selectedLocations = this.selectedLocations.filter(l => l !== location);
    console.log('Location removed:', location);
    console.log('Updated locations:', this.selectedLocations);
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
    console.log('🚀 Launch Now clicked - starting transition');
    console.log('📝 Job Title to be stored:', this.formData.jobTitle);
    console.log('📝 Selected Industries:', this.selectedIndustries);
    console.log('📝 Selected Skills:', this.selectedSkills);
    console.log('📝 From Time:', this.fromTime);
    console.log('📝 To Time:', this.toTime);
    
    // Store only specific fields: title, skills, timing, industries
    const specificFormData: SmartApplicationFormData = {
      formData: {
        jobTitle: this.formData.jobTitle,
        coverLetter: this.formData.coverLetter, // Store cover letter
        educationLevel: this.formData.educationLevel, // Store education
        experienceLevel: this.formData.experienceLevel, // Store experience
        fromSalary: this.formData.fromSalary, // Store salary
        toSalary: this.formData.toSalary, // Store salary
        selectedResume: this.formData.selectedResume, // Store resume
        activateSmart: this.formData.activateSmart, // Store smart activation
        jobTypes: this.formData.jobTypes, // Store job types
        workplaceTypes: this.formData.workplaceTypes // Store workplace types
      },
      selectedIndustries: this.selectedIndustries,
      selectedSkills: this.selectedSkills,
      selectedLocations: this.selectedLocations, // Store locations
      fromTime: this.fromTime,
      toTime: this.toTime
    };
    
    console.log('💾 Storing complete form data in service:', specificFormData);
    this.smartApplicationDataService.storeFormData(specificFormData);
    
    // Verify data was stored
    const storedData = this.smartApplicationDataService.getFormData();
    console.log('✅ Verification - Data stored in service:', storedData);
    console.log('✅ Verification - Job Title stored:', storedData?.formData?.jobTitle);
    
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
