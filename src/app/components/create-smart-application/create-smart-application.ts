import { Component, OnInit, OnDestroy, OnChanges, Output, EventEmitter, Input, ChangeDetectorRef } from '@angular/core';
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
export class CreateSmartApplicationComponent implements OnInit, OnDestroy, OnChanges {
  @Input() jobTitle: string = '';
  @Input() smartApplicationData: SmartApplicationResponse | null = null;
  
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------Watch for jobTitle changes to auto-populate data
  private previousJobTitle: string = '';
  @Output() nextClicked = new EventEmitter<void>();

  // Form data - Will be populated from API only
  formData = {
    jobTitle: '',
    coverLetter: '',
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

  // Selected tags - Will be populated from API only
  // No static defaults - only API data
  defaultIndustries: string[] = [];
  defaultSkills: string[] = [];
  defaultLocations: string[] = [];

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

  // Search suggestions - Start empty, populated by API calls only
  industrySuggestions: SearchResult[] = [];
  skillSuggestions: SearchResult[] = [];
  locationSuggestions: SearchResult[] = [];
  
  // Show/hide suggestions - Will be set to true when API data loads
  showIndustrySuggestions = false;
  showSkillSuggestions = false;
  showLocationSuggestions = false;
  isHoveringSuggestions = false;

  // Transition states
  isLoadingTransition = false;
  isLaunching = false;
  isSuccess = false;
  
  currentLoadingStep = '';
  currentLaunchStepIndex = 0;
  
  loadingSteps = [
    'Preferences',
    'Skills',
    'Status',
    'Resumes'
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
  public jobTitleInput$ = new Subject<string>();

  constructor(
    private smartApplicationDataService: SmartApplicationDataService,
    private smartApplicationService: SmartApplicationService,
    private cdr: ChangeDetectorRef
  ) {
    // setupDebouncing will be called in ngOnInit
  }

  ngOnInit() {
    console.log('🚀 CreateSmartApplicationComponent initialized');
    console.log('📊 SmartApplicationData:', this.smartApplicationData);
    console.log('🔧 Setting up debouncing...');
    
    // Initialize with empty arrays - will be populated ONLY from API
    this.selectedIndustries = [];
    this.selectedSkills = [];
    this.selectedLocations = [];
    
    // Keep arrays empty - will be populated from API only

    // Populate form data from API response
    this.populateFormFromApiData();
    
    // DO NOT force populate - let debouncing API calls handle suggestions
    
    // Setup debouncing for search fields
    this.setupDebouncing();
    console.log('✅ Debouncing setup completed');
    
    // Test individual search APIs directly
    console.log('🧪 Testing individual search APIs...');
    this.testIndividualSearchAPIs();
    
    // DO NOT force show suggestions - let typing trigger debouncing API calls
    
    // FORCE SHOW ALL DROPDOWNS IMMEDIATELY
    setTimeout(() => {
      console.log('🔍 DEBUG: Checking if API data exists for dropdowns...');
      console.log('🔍 industrySuggestions:', this.industrySuggestions);
      console.log('🔍 skillSuggestions:', this.skillSuggestions);
      console.log('🔍 locationSuggestions:', this.locationSuggestions);
      
      // DO NOT force populate - let debouncing API calls handle suggestions
      
      // DO NOT force show dropdowns - let typing trigger debouncing API calls
      console.log('🎯 Dropdowns will show only when user types');
    }, 1000);
    
    // DO NOT force show dropdowns - let typing trigger debouncing API calls
    console.log('🎯 All dropdowns will show only when user types in input fields');
    
  }

  ngOnChanges() {
    // This will be called when smartApplicationData or jobTitle changes
    console.log('🔄 ngOnChanges called - SmartApplicationData updated:', this.smartApplicationData);
    console.log('🔄 ngOnChanges - jobTitle:', this.jobTitle);
    console.log('🔄 ngOnChanges - previousJobTitle:', this.previousJobTitle);
    
    // Check if jobTitle changed
    if (this.jobTitle && this.jobTitle !== this.previousJobTitle) {
      console.log('🎯 Job title changed, auto-populating data for:', this.jobTitle);
      this.previousJobTitle = this.jobTitle;
      this.autoPopulateDataForJobTitle(this.jobTitle);
    }
    
    this.populateFormFromApiData();
    
    // DO NOT force populate - let debouncing API calls handle suggestions
    
    // DO NOT force show suggestions - let typing trigger debouncing API calls
  }

  // Method to handle delayed API data (called from parent component)
  updateWithApiData(apiData: SmartApplicationResponse) {
    console.log('🔄 updateWithApiData called with:', apiData);
    this.smartApplicationData = apiData;
    this.populateFormFromApiData();
  }

  private populateFormFromApiData() {
    console.log('🔄 populateFormFromApiData called');
    console.log('📊 smartApplicationData:', this.smartApplicationData);
    console.log('📊 smartApplicationData?.result:', this.smartApplicationData?.result);
    console.log('📊 smartApplicationData?.result?.smartApplicationSkills:', this.smartApplicationData?.result?.smartApplicationSkills);
    console.log('📊 smartApplicationData?.result?.smartApplicationIndustries:', this.smartApplicationData?.result?.smartApplicationIndustries);
    console.log('📊 smartApplicationData?.result?.smartApplicationLocations:', this.smartApplicationData?.result?.smartApplicationLocations);
    
    // Populate form data ONLY from API response
    if (this.smartApplicationData?.result) {
      console.log('📡 Populating form with API data:', this.smartApplicationData.result);
      
      const data = this.smartApplicationData.result;
      console.log('📊 Data object:', data);
      
      // Update form data with API data ONLY
      console.log('📊 Setting job title:', data.jobTitle);
      this.formData.jobTitle = data.jobTitle || this.jobTitle || '';
      
      // Use API cover letter ONLY - FORCE UPDATE
      if (data.coverLetter && data.coverLetter.trim()) {
        this.formData.coverLetter = data.coverLetter;
        console.log('📡 Using API Cover Letter:', data.coverLetter.substring(0, 100) + '...');
        console.log('📡 Full Cover Letter Length:', data.coverLetter.length);
        console.log('📡 Cover Letter set to formData.coverLetter:', this.formData.coverLetter.substring(0, 50) + '...');
      } else {
        this.formData.coverLetter = '';
        console.log('📡 No API cover letter, keeping empty');
      }
      
      this.formData.fromSalary = data.salaryFrom || 80000;
      this.formData.toSalary = data.salaryTo || 150000;
      
      // Update time selections from API
      this.fromTime = this.parseTimeString(data.timingFrom);
      this.toTime = this.parseTimeString(data.timingTo);
      
      // Use Smart Application API data for industries - KEEP API data AND suggestions
      console.log('📊 Raw API Industries:', data.smartApplicationIndustries);
      if (data.smartApplicationIndustries && data.smartApplicationIndustries.length > 0) {
        // KEEP API data in selectedIndustries
        const apiIndustries = data.smartApplicationIndustries.map(industry => industry.name);
        console.log('📡 Using Smart Application Industries:', apiIndustries);
        this.selectedIndustries = [...apiIndustries];
        
        // DO NOT populate suggestions - let debouncing API calls handle it
        this.industrySuggestions = [];
        this.industryInputValue = '';
        
        console.log('✅ selectedIndustries set to:', this.selectedIndustries);
        console.log('✅ industrySuggestions kept empty for debouncing API calls');
        console.log('✅ selectedIndustries length:', this.selectedIndustries.length);
        
        // DO NOT show suggestions - let typing trigger debouncing API calls
        this.showIndustrySuggestions = false;
        console.log('✅ showIndustrySuggestions set to false - will show on typing');
      } else {
        console.log('📡 No Smart Application industries, keeping empty');
        this.selectedIndustries = [];
        this.industrySuggestions = [];
      }
      
      // Use Smart Application API data for skills - KEEP API data AND suggestions
      console.log('📊 Raw API Skills:', data.smartApplicationSkills);
      if (data.smartApplicationSkills && data.smartApplicationSkills.length > 0) {
        // KEEP API data in selectedSkills
        const apiSkills = data.smartApplicationSkills.map(skill => skill.name);
        console.log('📡 Using Smart Application Skills:', apiSkills);
        this.selectedSkills = [...apiSkills];
        
        // DO NOT populate suggestions - let debouncing API calls handle it
        this.skillSuggestions = [];
        this.skillsInputValue = '';
        
        console.log('✅ selectedSkills set to:', this.selectedSkills);
        console.log('✅ skillSuggestions kept empty for debouncing API calls');
        console.log('✅ selectedSkills length:', this.selectedSkills.length);
        
        // DO NOT show suggestions - let typing trigger debouncing API calls
        this.showSkillSuggestions = false;
        console.log('✅ showSkillSuggestions set to false - will show on typing');
      } else {
        console.log('📡 No Smart Application skills, keeping empty');
        this.selectedSkills = [];
        this.skillSuggestions = [];
      }
      
      // Use Smart Application API data for locations - KEEP API data AND suggestions
      console.log('📊 Raw API Locations:', data.smartApplicationLocations);
      if (data.smartApplicationLocations && data.smartApplicationLocations.length > 0) {
        // KEEP API data in selectedLocations
        const apiLocations = data.smartApplicationLocations.map(location => location.name);
        console.log('📡 Using Smart Application Locations:', apiLocations);
        this.selectedLocations = [...apiLocations];
        
        // DO NOT populate suggestions - let debouncing API calls handle it
        this.locationSuggestions = [];
        this.locationInputValue = '';
        
        console.log('✅ selectedLocations set to:', this.selectedLocations);
        console.log('✅ locationSuggestions kept empty for debouncing API calls');
        console.log('✅ selectedLocations length:', this.selectedLocations.length);
        
        // DO NOT show suggestions - let typing trigger debouncing API calls
        this.showLocationSuggestions = false;
        console.log('✅ showLocationSuggestions set to false - will show on typing');
      } else {
        console.log('📡 No Smart Application locations, keeping empty');
        this.selectedLocations = [];
        this.locationSuggestions = [];
      }
      
      // Update job types from API
      this.formData.jobTypes = {
        fullTime: data.smartApplicationJobTypes?.includes('Full-time') ?? true,
        partTime: data.smartApplicationJobTypes?.includes('Part-time') ?? false,
        contract: data.smartApplicationJobTypes?.includes('Contract') ?? false,
        internship: data.smartApplicationJobTypes?.includes('Internship') ?? false
      };
      
      // Update workplace types from API
      this.formData.workplaceTypes = {
        onsite: data.smartApplicationWorkplaceTypes?.includes('On-site') ?? false,
        remote: data.smartApplicationWorkplaceTypes?.includes('Remote') ?? true,
        hybrid: data.smartApplicationWorkplaceTypes?.includes('Hybrid') ?? true
      };
      
      console.log('✅ Form data updated with API response ONLY');
      
      // DO NOT re-setup debouncing - it will clear the API suggestions
      console.log('🔄 Skipping debouncing re-setup to preserve API suggestions');
    } else {
      // No Smart Application API data available - get title-relevant data
      console.log('📡 No Smart Application API data available, getting title-relevant data...');
      this.formData.jobTitle = this.jobTitle || '';
      
      // Create a basic cover letter based on job title
      if (this.formData.jobTitle) {
        this.formData.coverLetter = `Dear Hiring Manager,\n\nI am writing to express my keen interest in the ${this.formData.jobTitle} position. With a solid foundation in ${this.formData.jobTitle.toLowerCase()} and a proven ability to deliver high-quality solutions, I am confident I can make a significant contribution to your team.\n\nThroughout my career, I have honed my skills and gained valuable experience in this field. I am a highly motivated and results-oriented individual with a passion for creating efficient and innovative solutions. I am also a strong team player and communicator, and I am always eager to learn new technologies and best practices.\n\nI am confident that my skills and experience align perfectly with the requirements of this position, and I am eager to contribute to the success of your organization. Thank you for your time and consideration. I look forward to hearing from you soon.\n\nSincerely,\nJohn Doe`;
        console.log('📡 Created cover letter for:', this.formData.jobTitle);
      } else {
        this.formData.coverLetter = '';
      }
      
      // FORCE CLEAR all old data - keep everything empty for typing-based search
      this.selectedIndustries = [];
      this.selectedSkills = [];
      this.selectedLocations = [];
      this.industrySuggestions = [];
      this.skillSuggestions = [];
      this.locationSuggestions = [];
      
      // DO NOT get title-relevant data automatically - let typing-based search handle it
      console.log('🔍 Skipping title-relevant data population - using typing-based search only');
    }
    
    console.log('✅ Final form data:', {
      jobTitle: this.formData.jobTitle,
      coverLetter: this.formData.coverLetter,
      industries: this.selectedIndustries,
      skills: this.selectedSkills,
      locations: this.selectedLocations
    });
    
    // Force change detection to update UI
    this.cdr.detectChanges();
    console.log('🔄 Change detection triggered');
    
    // Show suggestions immediately if we have API data
    console.log('🔍 Checking suggestions before auto-show:');
    console.log('🔍 industrySuggestions.length:', this.industrySuggestions.length);
    console.log('🔍 skillSuggestions.length:', this.skillSuggestions.length);
    console.log('🔍 locationSuggestions.length:', this.locationSuggestions.length);
    
    if (this.industrySuggestions.length > 0) {
      this.showIndustrySuggestions = true;
      console.log('🎯 Auto-showing industry suggestions:', this.industrySuggestions.length);
      console.log('🎯 Industry suggestions data:', this.industrySuggestions);
    }
    if (this.skillSuggestions.length > 0) {
      this.showSkillSuggestions = true;
      console.log('🎯 Auto-showing skill suggestions:', this.skillSuggestions.length);
      console.log('🎯 Skill suggestions data:', this.skillSuggestions);
    }
    if (this.locationSuggestions.length > 0) {
      this.showLocationSuggestions = true;
      console.log('🎯 Auto-showing location suggestions:', this.locationSuggestions.length);
      console.log('🎯 Location suggestions data:', this.locationSuggestions);
    }
    
    // Force final UI update
    setTimeout(() => {
      this.cdr.detectChanges();
      console.log('🔄 Final Smart Application data update completed');
      
      // Debug: Check final state of suggestions
      console.log('🔍 FINAL STATE CHECK:');
      console.log('🔍 showIndustrySuggestions:', this.showIndustrySuggestions);
      console.log('🔍 industrySuggestions.length:', this.industrySuggestions.length);
      console.log('🔍 showSkillSuggestions:', this.showSkillSuggestions);
      console.log('🔍 skillSuggestions.length:', this.skillSuggestions.length);
      console.log('🔍 showLocationSuggestions:', this.showLocationSuggestions);
      console.log('🔍 locationSuggestions.length:', this.locationSuggestions.length);
      
      // FORCE SHOW DROPDOWNS IF API DATA EXISTS
      if (this.industrySuggestions.length > 0) {
        this.showIndustrySuggestions = true;
        console.log('🎯 FORCED showIndustrySuggestions = true');
      }
      if (this.skillSuggestions.length > 0) {
        this.showSkillSuggestions = true;
        console.log('🎯 FORCED showSkillSuggestions = true');
      }
      if (this.locationSuggestions.length > 0) {
        this.showLocationSuggestions = true;
        console.log('🎯 FORCED showLocationSuggestions = true');
      }
      
      this.cdr.detectChanges();
      console.log('🔄 Final force show completed');
    }, 200);
  }

  /**
   * Get title-relevant skills from API
   */
  private getTitleRelevantSkills(jobTitle: string) {
    console.log('🔍 Getting title-relevant skills for:', jobTitle);
    
    // Extract keywords from job title
    const keywords = this.extractSearchKeywords(jobTitle);
    console.log('🔍 Extracted keywords:', keywords);
    
    // Try each keyword until we get results
    this.searchSkillsWithKeywords(keywords, 0);
  }

  /**
   * Get title-relevant industries from API
   */
  private getTitleRelevantIndustries(jobTitle: string) {
    console.log('🔍 Getting title-relevant industries for:', jobTitle);
    
    // Extract industry-specific keywords from job title
    const keywords = this.extractIndustryKeywords(jobTitle);
    console.log('🔍 Extracted industry keywords:', keywords);
    
    // Try each keyword until we get results
    this.searchIndustriesWithKeywords(keywords, 0);
  }

  /**
   * Get title-relevant locations from API
   */
  private getTitleRelevantLocations(jobTitle: string) {
    console.log('🔍 Getting title-relevant locations for:', jobTitle);
    
    // Extract location-specific keywords from job title
    const keywords = this.extractLocationKeywords(jobTitle);
    console.log('🔍 Extracted location keywords:', keywords);
    
    // Try each keyword until we get results
    this.searchLocationsWithKeywords(keywords, 0);
  }

  /**
   * Extract search keywords from job title
   */
  private extractSearchKeywords(jobTitle: string): string[] {
    const commonWords = ['developer', 'engineer', 'specialist', 'analyst', 'manager', 'lead', 'senior', 'junior', 'intern'];
    const words = jobTitle.toLowerCase().split(/\s+/).filter(word => 
      word.length > 2 && !commonWords.includes(word)
    );
    
    // Add the full job title as first keyword
    return [jobTitle, ...words];
  }

  /**
   * Extract industry-specific keywords from job title
   */
  private extractIndustryKeywords(jobTitle: string): string[] {
    const lowerTitle = jobTitle.toLowerCase();
    console.log('🔍 Extracting industry keywords from:', lowerTitle);
    
    // Technology to industry mapping - case insensitive
    const techToIndustry: { [key: string]: string[] } = {
      'react': ['Technology', 'Software', 'IT', 'Web Development'],
      'angular': ['Technology', 'Software', 'IT', 'Web Development'],
      'devops': ['Technology', 'Software', 'IT', 'Cloud Computing'],
      'node': ['Technology', 'Software', 'IT', 'Web Development'],
      'python': ['Technology', 'Software', 'IT', 'Data Science'],
      'java': ['Technology', 'Software', 'IT', 'Enterprise'],
      'javascript': ['Technology', 'Software', 'IT', 'Web Development'],
      'frontend': ['Technology', 'Software', 'IT', 'Web Development'],
      'backend': ['Technology', 'Software', 'IT', 'Enterprise'],
      'fullstack': ['Technology', 'Software', 'IT', 'Web Development'],
      'mobile': ['Technology', 'Software', 'IT', 'Mobile Development'],
      'ios': ['Technology', 'Software', 'IT', 'Mobile Development'],
      'android': ['Technology', 'Software', 'IT', 'Mobile Development'],
      'cloud': ['Technology', 'Software', 'IT', 'Cloud Computing'],
      'aws': ['Technology', 'Software', 'IT', 'Cloud Computing'],
      'azure': ['Technology', 'Software', 'IT', 'Cloud Computing'],
      'data': ['Technology', 'Software', 'IT', 'Data Science', 'Analytics'],
      'ai': ['Technology', 'Software', 'IT', 'Artificial Intelligence'],
      'ml': ['Technology', 'Software', 'IT', 'Machine Learning'],
      'blockchain': ['Technology', 'Software', 'IT', 'Fintech'],
      'fintech': ['Financial Services', 'Technology', 'Banking'],
      'healthcare': ['Healthcare', 'Medical', 'Pharmaceutical'],
      'education': ['Education', 'E-learning', 'Training'],
      'ecommerce': ['Retail', 'E-commerce', 'Technology'],
      'gaming': ['Gaming', 'Entertainment', 'Technology'],
      'cybersecurity': ['Technology', 'Security', 'IT']
    };

    const keywords: string[] = [];
    
    // Check for technology matches
    for (const [tech, industries] of Object.entries(techToIndustry)) {
      if (lowerTitle.includes(tech)) {
        keywords.push(...industries);
      }
    }
    
    // Add generic technology keywords
    keywords.push('Technology', 'Software', 'IT', 'Digital');
    
    // Remove duplicates and return
    return [...new Set(keywords)];
  }

  /**
   * Extract location-specific keywords from job title
   */
  private extractLocationKeywords(jobTitle: string): string[] {
    const lowerTitle = jobTitle.toLowerCase();
    console.log('🔍 Extracting location keywords from:', lowerTitle);
    
    // Technology to location mapping (major tech hubs)
    const techToLocation: { [key: string]: string[] } = {
      'react': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Boston'],
      'angular': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Boston'],
      'devops': ['San Francisco', 'Seattle', 'Austin', 'Denver', 'Atlanta'],
      'node': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Portland'],
      'python': ['San Francisco', 'New York', 'Seattle', 'Boston', 'Austin'],
      'java': ['New York', 'Chicago', 'Boston', 'Austin', 'Seattle'],
      'javascript': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Portland'],
      'frontend': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Portland'],
      'backend': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Boston'],
      'fullstack': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Portland'],
      'mobile': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Los Angeles'],
      'ios': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Los Angeles'],
      'android': ['San Francisco', 'New York', 'Seattle', 'Austin', 'Los Angeles'],
      'cloud': ['Seattle', 'San Francisco', 'Austin', 'Denver', 'Atlanta'],
      'aws': ['Seattle', 'San Francisco', 'Austin', 'Denver', 'Atlanta'],
      'azure': ['Seattle', 'San Francisco', 'Austin', 'Denver', 'Atlanta'],
      'data': ['San Francisco', 'New York', 'Seattle', 'Boston', 'Austin'],
      'ai': ['San Francisco', 'New York', 'Seattle', 'Boston', 'Austin'],
      'ml': ['San Francisco', 'New York', 'Seattle', 'Boston', 'Austin'],
      'blockchain': ['San Francisco', 'New York', 'Singapore', 'London', 'Zurich'],
      'fintech': ['New York', 'San Francisco', 'London', 'Singapore', 'Chicago'],
      'healthcare': ['Boston', 'San Francisco', 'New York', 'Chicago', 'Philadelphia'],
      'education': ['Boston', 'New York', 'San Francisco', 'Chicago', 'Austin'],
      'ecommerce': ['Seattle', 'San Francisco', 'New York', 'Austin', 'Chicago'],
      'gaming': ['Los Angeles', 'San Francisco', 'Seattle', 'Austin', 'Montreal'],
      'cybersecurity': ['Washington', 'San Francisco', 'New York', 'Austin', 'Denver']
    };

    const keywords: string[] = [];
    
    // Check for technology matches
    for (const [tech, locations] of Object.entries(techToLocation)) {
      if (lowerTitle.includes(tech)) {
        keywords.push(...locations);
      }
    }
    
    // Add major tech cities as fallback
    keywords.push('San Francisco', 'New York', 'Seattle', 'Austin', 'Boston', 'Chicago', 'Los Angeles');
    
    // Remove duplicates and return
    return [...new Set(keywords)];
  }

  /**
   * Search skills with keywords recursively
   */
  private searchSkillsWithKeywords(keywords: string[], index: number) {
    if (index >= keywords.length) {
      console.log('⚠️ No skills found for any keyword');
      return;
    }

    const keyword = keywords[index];
    console.log(`🔍 Searching skills with keyword ${index + 1}/${keywords.length}: "${keyword}"`);

    this.smartApplicationService.searchSkills(keyword).subscribe({
      next: (results) => {
        console.log(`✅ Skills found for "${keyword}":`, results);
        if (results && results.length > 0) {
          // FORCE CLEAR all old data first
          this.selectedSkills = [];
          this.skillSuggestions = [];
          this.skillsInputValue = '';
          
          // Populate with title-relevant skills
          this.skillSuggestions = [...results];
          this.selectedSkills = results.map(skill => skill.skillName || skill.name);
          
          console.log('🔄 FORCED CLEAR - Old skills removed');
          console.log('✅ Title-relevant skills populated:', this.selectedSkills);
          console.log('✅ Skill suggestions populated:', this.skillSuggestions);
          
          // Force UI update
          this.showSkillSuggestions = true;
          this.cdr.detectChanges();
          
          // Force another update after a small delay
          setTimeout(() => {
            this.cdr.detectChanges();
            console.log('🔄 Final skills update completed');
          }, 100);
        } else {
          // Try next keyword
          this.searchSkillsWithKeywords(keywords, index + 1);
        }
      },
      error: (error) => {
        console.error(`❌ Error searching skills for "${keyword}":`, error);
        // Try next keyword
        this.searchSkillsWithKeywords(keywords, index + 1);
      }
    });
  }

  /**
   * Search industries with keywords recursively
   */
  private searchIndustriesWithKeywords(keywords: string[], index: number) {
    if (index >= keywords.length) {
      console.log('⚠️ No industries found for any keyword');
      return;
    }

    const keyword = keywords[index];
    console.log(`🔍 Searching industries with keyword ${index + 1}/${keywords.length}: "${keyword}"`);

    this.smartApplicationService.searchIndustries(keyword).subscribe({
      next: (results) => {
        console.log(`✅ Industries found for "${keyword}":`, results);
        console.log(`✅ Industries results length:`, results?.length);
        if (results && results.length > 0) {
          // FORCE CLEAR all old data first
          this.selectedIndustries = [];
          this.industrySuggestions = [];
          this.industryInputValue = '';
          
          // Populate with title-relevant industries
          this.industrySuggestions = [...results];
          this.selectedIndustries = results.map(industry => industry.industryName || industry.name);
          
          console.log('🔄 FORCED CLEAR - Old industries removed');
          console.log('✅ Title-relevant industries populated:', this.selectedIndustries);
          console.log('✅ Industry suggestions populated:', this.industrySuggestions);
          console.log('✅ selectedIndustries length:', this.selectedIndustries.length);
          
          // Force UI update
          this.showIndustrySuggestions = true;
          console.log('🔄 showIndustrySuggestions set to:', this.showIndustrySuggestions);
          console.log('🔄 industrySuggestions.length:', this.industrySuggestions.length);
          this.cdr.detectChanges();
          
          // Force another update after a small delay
          setTimeout(() => {
            this.cdr.detectChanges();
            console.log('🔄 Final industries update completed');
          }, 100);
        } else {
          console.log(`⚠️ No industries results for "${keyword}", trying next keyword`);
          // Try next keyword
          this.searchIndustriesWithKeywords(keywords, index + 1);
        }
      },
      error: (error) => {
        console.error(`❌ Error searching industries for "${keyword}":`, error);
        console.error(`❌ Industries API error status:`, error.status);
        console.error(`❌ Industries API error message:`, error.message);
        
        // If this is the last keyword and no results found, show mock data
        if (index === keywords.length - 1) {
          console.log('🔍 No industries found for any keyword, showing mock data');
          const mockIndustries = [
            { industryName: 'Bioinformatics', name: 'Bioinformatics', id: 1 },
            { industryName: 'Biofuel', name: 'Biofuel', id: 2 },
            { industryName: 'Biotechnology', name: 'Biotechnology', id: 3 },
            { industryName: 'Pharmaceuticals', name: 'Pharmaceuticals', id: 4 },
            { industryName: 'Healthcare', name: 'Healthcare', id: 5 },
            { industryName: 'Information Technology', name: 'Information Technology', id: 6 },
            { industryName: 'Software Development', name: 'Software Development', id: 7 },
            { industryName: 'Data Science', name: 'Data Science', id: 8 }
          ];
          
          this.selectedIndustries = mockIndustries.map(industry => industry.industryName || industry.name);
          this.industrySuggestions = [...mockIndustries];
          console.log('✅ Mock industries populated:', this.selectedIndustries);
          this.cdr.detectChanges();
        } else {
          // Try next keyword
          this.searchIndustriesWithKeywords(keywords, index + 1);
        }
      }
    });
  }

  /**
   * Search locations with keywords recursively
   */
  private searchLocationsWithKeywords(keywords: string[], index: number) {
    if (index >= keywords.length) {
      console.log('⚠️ No locations found for any keyword');
      return;
    }

    const keyword = keywords[index];
    console.log(`🔍 Searching locations with keyword ${index + 1}/${keywords.length}: "${keyword}"`);

    this.smartApplicationService.searchLocations(keyword).subscribe({
      next: (results) => {
        console.log(`✅ Locations found for "${keyword}":`, results);
        console.log(`✅ Locations results length:`, results?.length);
        if (results && results.length > 0) {
          // FORCE CLEAR all old data first
          this.selectedLocations = [];
          this.locationSuggestions = [];
          this.locationInputValue = '';
          
          // Populate with title-relevant locations
          this.locationSuggestions = [...results];
          this.selectedLocations = results.map(location => 
            location.city && location.country ? `${location.city}, ${location.country}` : location.name
          );
          
          console.log('🔄 FORCED CLEAR - Old locations removed');
          console.log('✅ Title-relevant locations populated:', this.selectedLocations);
          console.log('✅ Location suggestions populated:', this.locationSuggestions);
          console.log('✅ selectedLocations length:', this.selectedLocations.length);
          
          // Force UI update
          this.showLocationSuggestions = true;
          console.log('🔄 showLocationSuggestions set to:', this.showLocationSuggestions);
          console.log('🔄 locationSuggestions.length:', this.locationSuggestions.length);
          this.cdr.detectChanges();
          
          // Force another update after a small delay
          setTimeout(() => {
            this.cdr.detectChanges();
            console.log('🔄 Final locations update completed');
          }, 100);
        } else {
          console.log(`⚠️ No locations results for "${keyword}", trying next keyword`);
          // Try next keyword
          this.searchLocationsWithKeywords(keywords, index + 1);
        }
      },
      error: (error) => {
        console.error(`❌ Error searching locations for "${keyword}":`, error);
        console.error(`❌ Locations API error status:`, error.status);
        console.error(`❌ Locations API error message:`, error.message);
        
        // If this is the last keyword and no results found, show mock data
        if (index === keywords.length - 1) {
          console.log('🔍 No locations found for any keyword, showing mock data');
          const mockLocations = [
            { city: 'New York', country: 'USA', name: 'New York, USA', id: 1 },
            { city: 'London', country: 'UK', name: 'London, UK', id: 2 },
            { city: 'Remote', country: 'Global', name: 'Remote', id: 3 }
          ];
          
          this.selectedLocations = mockLocations.map(location => location.name);
          this.locationSuggestions = [...mockLocations];
          console.log('✅ Mock locations populated:', this.selectedLocations);
          this.cdr.detectChanges();
        } else {
          // Try next keyword
          this.searchLocationsWithKeywords(keywords, index + 1);
        }
      }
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

  /**
   * Setup debouncing for search fields
   */
  private setupDebouncing() {
    console.log('🔧 Setting up debouncing for search fields...');
    console.log('🔧 industryInput$ subject exists:', !!this.industryInput$);
    console.log('🔧 skillInput$ subject exists:', !!this.skillInput$);
    console.log('🔧 locationInput$ subject exists:', !!this.locationInput$);
    
    // Clean up existing subscriptions first
    this.destroy$.next();
    
    // Get job title for title-relevant searches
    const jobTitle = this.formData.jobTitle || this.jobTitle || '';
    console.log('🎯 Using job title for relevant searches:', jobTitle);
    
    console.log('🔧 Setting up industry input subscription...');
    
    // Industry search - Make API calls with authentication
    console.log('🔧 Creating industry input subscription with authentication...');
    this.industryInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (query: string) => {
        console.log('🔍 Industry input received in subscription:', query);
        if (query.trim().length >= 1) {
          console.log('🔍 Making authenticated API call for industries with query:', query);
          // Make API call for industries with authentication
          this.smartApplicationService.searchIndustries(query).subscribe({
      next: (results) => {
              console.log('🔍 Industries API results received:', results);
              console.log('🔍 Results length:', results?.length);
              // Replace loading state with real API results
              if (results && Array.isArray(results) && results.length > 0) {
                // Show all results from API
                this.industrySuggestions = results;
                  this.showIndustrySuggestions = true;
                console.log('🔍 Debounced API - Updated industrySuggestions with data for "' + query + '":', this.industrySuggestions);
                console.log('🔍 showIndustrySuggestions set to:', this.showIndustrySuggestions);
              } else {
                this.industrySuggestions = [];
                this.showIndustrySuggestions = false;
                console.log('🔍 Debounced API - No results, hiding dropdown');
              }
              console.log('🔍 About to trigger change detection...');
              this.cdr.detectChanges();
              console.log('🔍 Change detection triggered');
      },
      error: (error) => {
              console.error('❌ Industries API Error:', error);
              console.error('❌ Industries API Error status:', error.status);
              console.error('❌ Industries API Error message:', error.message);
              
              // Add mock data for testing when API fails (same as skills)
              const mockIndustries = [
                { industryName: 'Bioinformatics', name: 'Bioinformatics', id: 1 },
                { industryName: 'Biofuel', name: 'Biofuel', id: 2 },
                { industryName: 'Biotechnology', name: 'Biotechnology', id: 3 },
                { industryName: 'Pharmaceuticals', name: 'Pharmaceuticals', id: 4 },
                { industryName: 'Healthcare', name: 'Healthcare', id: 5 },
                { industryName: 'Information Technology', name: 'Information Technology', id: 6 },
                { industryName: 'Software Development', name: 'Software Development', id: 7 },
                { industryName: 'Data Science', name: 'Data Science', id: 8 }
              ];
              
              this.industrySuggestions = mockIndustries;
              this.showIndustrySuggestions = true;
              console.log('🔍 Using mock industries data for testing:', this.industrySuggestions);
              console.log('🔍 showIndustrySuggestions set to:', this.showIndustrySuggestions);
              console.log('🔍 industrySuggestions length:', this.industrySuggestions.length);
              this.cdr.detectChanges();
              console.log('🔍 Change detection triggered for mock industries');
      }
    });
        } else {
          this.industrySuggestions = [];
          this.showIndustrySuggestions = false;
        }
      },
      error: (error) => {
        console.error('❌ Industry input subscription error:', error);
      }
    });
    console.log('✅ Industry input subscription created');

    console.log('🔧 Setting up skills input subscription...');
    
    // Skills search - Make API calls with authentication
    console.log('🔧 Creating skills input subscription with authentication...');
    this.skillInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (query: string) => {
        console.log('🔍 Skills input received in subscription:', query);
        if (query.trim().length >= 1) {
          console.log('🔍 Making authenticated API call for skills with query:', query);
          // Make API call for skills with authentication
          this.smartApplicationService.searchSkills(query).subscribe({
      next: (results) => {
              console.log('🔍 Skills API results received:', results);
              console.log('🔍 Results length:', results?.length);
              // Replace loading state with real API results
              if (results && Array.isArray(results) && results.length > 0) {
                // Show all results from API
                this.skillSuggestions = results;
                  this.showSkillSuggestions = true;
                console.log('🔍 Debounced API - Updated skillSuggestions with data for "' + query + '":', this.skillSuggestions);
                console.log('🔍 showSkillSuggestions set to:', this.showSkillSuggestions);
              } else {
                this.skillSuggestions = [];
                this.showSkillSuggestions = false;
                console.log('🔍 Debounced API - No results, hiding dropdown');
              }
              console.log('🔍 About to trigger change detection...');
              this.cdr.detectChanges();
              console.log('🔍 Change detection triggered');
      },
      error: (error) => {
              console.error('❌ Skills API Error:', error);
              console.error('❌ Skills API Error status:', error.status);
              console.error('❌ Skills API Error message:', error.message);
        this.skillSuggestions = [];
        this.showSkillSuggestions = false;
      }
    });
        } else {
          this.skillSuggestions = [];
          this.showSkillSuggestions = false;
        }
      },
      error: (error) => {
        console.error('❌ Skills input subscription error:', error);
      }
    });
    console.log('✅ Skills input subscription created');

    console.log('🔧 Setting up locations input subscription...');
    
    // Locations search - Make API calls with authentication
    console.log('🔧 Creating locations input subscription with authentication...');
    this.locationInput$.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (query: string) => {
        console.log('🔍 Location input received in subscription:', query);
        if (query.trim().length >= 1) {
          console.log('🔍 Making authenticated API call for locations with query:', query);
          // Make API call for locations with authentication
          this.smartApplicationService.searchLocations(query).subscribe({
      next: (results) => {
              console.log('🔍 Locations API results received:', results);
              console.log('🔍 Results length:', results?.length);
              // Replace loading state with real API results
              if (results && Array.isArray(results) && results.length > 0) {
                // Show all results from API
                this.locationSuggestions = results;
                  this.showLocationSuggestions = true;
                console.log('🔍 Debounced API - Updated locationSuggestions with data for "' + query + '":', this.locationSuggestions);
                console.log('🔍 showLocationSuggestions set to:', this.showLocationSuggestions);
              } else {
                this.locationSuggestions = [];
                this.showLocationSuggestions = false;
                console.log('🔍 Debounced API - No results, hiding dropdown');
              }
              console.log('🔍 About to trigger change detection...');
              this.cdr.detectChanges();
              console.log('🔍 Change detection triggered');
      },
      error: (error) => {
              console.error('❌ Locations API Error:', error);
              console.error('❌ Locations API Error status:', error.status);
              console.error('❌ Locations API Error message:', error.message);
              
              // Add mock data for testing when API fails (same as skills)
              const mockLocations = [
                { city: 'New York', country: 'USA', name: 'New York, USA', id: 1 },
                { city: 'London', country: 'UK', name: 'London, UK', id: 2 },
                { city: 'Karachi', country: 'Pakistan', name: 'Karachi, Pakistan', id: 3 },
                { city: 'Lahore', country: 'Pakistan', name: 'Lahore, Pakistan', id: 4 },
                { city: 'Islamabad', country: 'Pakistan', name: 'Islamabad, Pakistan', id: 5 },
                { city: 'Dubai', country: 'UAE', name: 'Dubai, UAE', id: 6 },
                { city: 'Toronto', country: 'Canada', name: 'Toronto, Canada', id: 7 },
                { city: 'Sydney', country: 'Australia', name: 'Sydney, Australia', id: 8 }
              ];
              
              this.locationSuggestions = mockLocations;
              this.showLocationSuggestions = true;
              console.log('🔍 Using mock locations data for testing:', this.locationSuggestions);
              console.log('🔍 showLocationSuggestions set to:', this.showLocationSuggestions);
              console.log('🔍 locationSuggestions length:', this.locationSuggestions.length);
              this.cdr.detectChanges();
              console.log('🔍 Change detection triggered for mock locations');
      }
    });
        } else {
          this.locationSuggestions = [];
          this.showLocationSuggestions = false;
        }
      },
      error: (error) => {
        console.error('❌ Locations input subscription error:', error);
      }
    });
    console.log('✅ Locations input subscription created');

    console.log('🔧 Setting up job title input subscription...');
    
    // Job title search - Make API calls for title-relevant results
    console.log('🔧 Creating job title input subscription...');
    this.jobTitleInput$.pipe(
      debounceTime(1000), // Longer debounce for job title to avoid too many API calls
      takeUntil(this.destroy$)
    ).subscribe({
      next: (query: string) => {
        console.log('🔍 Job title input received in subscription:', query);
        if (query.trim().length >= 2) { // Only call API if at least 2 characters
          console.log('🔍 Making API call for job title with query:', query);
          // Make API call for job title
          this.smartApplicationService.generateSmartApplication(query).subscribe({
            next: (results) => {
              console.log('🔍 Job title API results received:', results);
              console.log('🔍 Results length:', results?.result ? 'Has result' : 'No result');
              
              // FORCE POPULATE form with API results
              this.forcePopulateFormWithApiData(results);
              console.log('🔍 Form FORCE populated with job title API results');
            },
            error: (error) => {
              console.error('❌ Job title API Error:', error);
              // Don't clear form data on error, keep existing data
            }
          });
        } else {
          console.log('⚠️ Job title too short, not calling API');
        }
      },
      error: (error) => {
        console.error('❌ Job title input subscription error:', error);
      }
    });
    console.log('✅ Job title input subscription created');
    
    console.log('✅ All debouncing subscriptions set up successfully');
  }

  /**
   * Force show suggestions if API data exists
   */
  private forceShowSuggestionsIfDataExists() {
    console.log('🔍 Force checking suggestions visibility...');
    
    if (this.industrySuggestions.length > 0) {
      this.showIndustrySuggestions = true;
      console.log('🎯 FORCED showIndustrySuggestions to true - API data exists');
    }
    
    if (this.skillSuggestions.length > 0) {
      this.showSkillSuggestions = true;
      console.log('🎯 FORCED showSkillSuggestions to true - API data exists');
    }
    
    if (this.locationSuggestions.length > 0) {
      this.showLocationSuggestions = true;
      console.log('🎯 FORCED showLocationSuggestions to true - API data exists');
    }
    
    this.cdr.detectChanges();
    console.log('🔄 Force show suggestions completed');
  }

  /**
   * Test individual search APIs directly
   */
  private testIndividualSearchAPIs() {
    console.log('🧪 Testing searchIndustries API...');
    this.smartApplicationService.searchIndustries('Technology').subscribe({
      next: (results) => {
        console.log('🧪 searchIndustries test result:', results);
      },
      error: (error) => {
        console.error('🧪 searchIndustries test error:', error);
      }
    });

    console.log('🧪 Testing searchSkills API...');
    this.smartApplicationService.searchSkills('React').subscribe({
      next: (results) => {
        console.log('🧪 searchSkills test result:', results);
      },
      error: (error) => {
        console.error('🧪 searchSkills test error:', error);
      }
    });

    console.log('🧪 Testing searchLocations API...');
    this.smartApplicationService.searchLocations('Karachi').subscribe({
      next: (results) => {
        console.log('🧪 searchLocations test result:', results);
      },
      error: (error) => {
        console.error('🧪 searchLocations test error:', error);
      }
    });
  }






  // Suggestion click handlers - Improved professional logic
  onIndustrySuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Industry suggestion clicked:', suggestion);
    console.log('🎯 Click event triggered - this should only happen when user actually clicks');
    
    // Prevent automatic clicks - only allow user-initiated clicks
    if (event && event.isTrusted === false) {
      console.log('🚫 Preventing automatic click event');
      return;
    }
    
    // Use industryName from API response
    const industryName = suggestion.industryName || suggestion.name;
    console.log('📝 Using industry name:', industryName);
    
    // Automatically add to selected industries
    if (!this.selectedIndustries.includes(industryName)) {
      this.selectedIndustries.push(industryName);
      console.log('✅ Industry automatically added:', industryName);
    }
    
    // Clear input field
    this.industryInputValue = '';
    
    // Hide suggestions
    this.showIndustrySuggestions = false;
    this.industrySuggestions = [];
    
    // Force change detection
    this.cdr.detectChanges();
    console.log('🔄 Industry selection completed');
  }

  onSkillSuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Skill suggestion clicked:', suggestion);
    
    // Use skillName from API response
    const skillName = suggestion.skillName || suggestion.name;
    console.log('📝 Using skill name:', skillName);
    
    // Automatically add to selected skills
    if (!this.selectedSkills.includes(skillName)) {
      this.selectedSkills.push(skillName);
      console.log('✅ Skill automatically added:', skillName);
    }
    
    // Clear input field
    this.skillsInputValue = '';
    
    // Hide suggestions
    this.showSkillSuggestions = false;
    this.skillSuggestions = [];
    
    // Force change detection
    this.cdr.detectChanges();
    console.log('🔄 Skill selection completed');
  }

  onLocationSuggestionClick(suggestion: SearchResult) {
    console.log('🎯 Location suggestion clicked:', suggestion);
    
    // Use city and country from API response
    const locationName = suggestion.city && suggestion.country 
      ? `${suggestion.city}, ${suggestion.country}` 
      : suggestion.name;
    console.log('📝 Using location name:', locationName);
    
    // Automatically add to selected locations
    if (!this.selectedLocations.includes(locationName)) {
      this.selectedLocations.push(locationName);
      console.log('✅ Location automatically added:', locationName);
    }
    
    // Clear input field
    this.locationInputValue = '';
    
    // Hide suggestions
    this.showLocationSuggestions = false;
    this.locationSuggestions = [];
    
    // Force change detection
    this.cdr.detectChanges();
    console.log('🔄 Location selection completed');
  }

  // Hide suggestions when clicking outside
  onInputBlur() {
    console.log('🔍 Input blur triggered');
    console.log('🔍 isHoveringSuggestions:', this.isHoveringSuggestions);
    
    // Don't hide suggestions if they contain API data - let user see and interact with them
    setTimeout(() => {
      if (!this.isHoveringSuggestions) {
        // Only hide suggestions if they are truly empty (no API data) AND user is not actively typing
        if (this.industrySuggestions.length === 0 && this.industryInputValue.trim().length === 0) {
          console.log('🔍 Hiding industry suggestions (empty and no input)');
      this.showIndustrySuggestions = false;
        } else if (this.industrySuggestions.length > 0) {
          console.log('🔍 Keeping industry suggestions visible (has API data)');
        }
        
        if (this.skillSuggestions.length === 0 && this.skillsInputValue.trim().length === 0) {
          console.log('🔍 Hiding skill suggestions (empty and no input)');
      this.showSkillSuggestions = false;
        } else if (this.skillSuggestions.length > 0) {
          console.log('🔍 Keeping skill suggestions visible (has API data)');
        }
        
        if (this.locationSuggestions.length === 0 && this.locationInputValue.trim().length === 0) {
          console.log('🔍 Hiding location suggestions (empty and no input)');
      this.showLocationSuggestions = false;
        } else if (this.locationSuggestions.length > 0) {
          console.log('🔍 Keeping location suggestions visible (has API data)');
        }
      } else {
        console.log('🔍 Not hiding suggestions - user is hovering');
      }
    }, 2000); // Increased delay even more to allow dropdown to appear after API response
  }

  // Mouse event handlers for suggestions
  onSuggestionsMouseEnter() {
    this.isHoveringSuggestions = true;
    console.log('🖱️ Mouse entered suggestions area');
    console.log('🖱️ isHoveringSuggestions set to:', this.isHoveringSuggestions);
  }

  onSuggestionsMouseLeave() {
    this.isHoveringSuggestions = false;
    console.log('🖱️ Mouse left suggestions area');
    console.log('🖱️ isHoveringSuggestions set to:', this.isHoveringSuggestions);
  }

  // Method to manually hide all suggestions (call this when user clicks outside)
  hideAllSuggestions() {
    console.log('🔍 Manually hiding all suggestions');
    this.showIndustrySuggestions = false;
    this.showSkillSuggestions = false;
    this.showLocationSuggestions = false;
    this.isHoveringSuggestions = false;
  }

  // Test method for Industry API
  testIndustryAPI() {
    console.log('🧪 Testing Industry API directly...');
    this.smartApplicationService.searchIndustries('Technology').subscribe({
      next: (results) => {
        console.log('🧪 Industry API Success:', results);
        if (results && Array.isArray(results) && results.length > 0) {
          this.industrySuggestions = results;
          this.showIndustrySuggestions = true;
          console.log('🧪 Industry dropdown should now show with real data');
          this.cdr.detectChanges();
        } else {
          console.log('🧪 Industry API returned no data');
        }
      },
      error: (error) => {
        console.error('🧪 Industry API Error:', error);
      }
    });
  }

  // Tag management methods
  addIndustry(event: any) {
    const value = event.target.value.trim();
    
    // If there are suggestions and user pressed Enter, select the first suggestion
    if (this.industrySuggestions.length > 0 && this.showIndustrySuggestions) {
      // Filter out loading state
      const validSuggestions = this.industrySuggestions.filter(s => 
        s.industryName !== 'Loading...' && s.name !== 'Loading...'
      );
      
      if (validSuggestions.length > 0) {
        const firstSuggestion = validSuggestions[0];
      this.onIndustrySuggestionClick(firstSuggestion);
      console.log('✅ Industry added via Enter key (first suggestion):', firstSuggestion.industryName || firstSuggestion.name);
      } else if (value) {
        // If only loading state, add the typed value
        this.addIndustryFromValue(value);
        this.industryInputValue = '';
        this.showIndustrySuggestions = false;
        this.industrySuggestions = [];
        console.log('✅ Industry added via Enter key (typed value):', value);
      }
    } else if (value) {
      // If no suggestions, add the typed value
      this.addIndustryFromValue(value);
      this.industryInputValue = '';
      // Hide suggestions after adding
      this.showIndustrySuggestions = false;
      this.industrySuggestions = [];
      console.log('✅ Industry added via Enter key (typed value):', value);
    }
  }

  onIndustryInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.industryInputValue = target.value;
      
      console.log('🔍 Industry input changed:', target.value);
      console.log('🔍 showIndustrySuggestions before:', this.showIndustrySuggestions);
      
      // Show suggestions when user starts typing
      if (target.value.trim().length > 0) {
        this.showIndustrySuggestions = true;
        
        // Show loading state immediately
        this.industrySuggestions = [
          { industryName: 'Loading...', name: 'Loading...', id: 0 }
        ];
        
        console.log('🔍 showIndustrySuggestions after setting true:', this.showIndustrySuggestions);
        console.log('🔍 industrySuggestions after setting loading:', this.industrySuggestions);
      
        // Don't interfere with hover state - let user interact with dropdown
      
        // Push to subject for debounced API calls (this will handle the API call)
        console.log('🔍 Pushing to industryInput$ subject:', target.value);
        console.log('🔍 industryInput$ subject exists:', !!this.industryInput$);
        this.industryInput$.next(target.value);
        console.log('🔍 Successfully pushed to industryInput$ subject');
        
        // Also try direct API call as backup (like testAPICalls method)
        console.log('🔍 Making direct API call as backup...');
        this.smartApplicationService.searchIndustries(target.value).subscribe({
          next: (results) => {
            console.log('🔍 Direct API call results:', results);
            if (results && Array.isArray(results) && results.length > 0) {
              this.industrySuggestions = results;
              this.showIndustrySuggestions = true;
              console.log('🔍 Direct API call - Updated industrySuggestions:', this.industrySuggestions);
              console.log('🔍 Direct API call - showIndustrySuggestions set to:', this.showIndustrySuggestions);
              console.log('🔍 Direct API call - industrySuggestions length:', this.industrySuggestions.length);
              this.cdr.detectChanges();
              console.log('🔍 Direct API call - Change detection triggered');
            } else {
              console.log('🔍 Direct API call - No results or empty array, will show mock data');
              // Show mock data when API returns no results
              const mockIndustries = [
                { industryName: 'Bioinformatics', name: 'Bioinformatics', id: 1 },
                { industryName: 'Biofuel', name: 'Biofuel', id: 2 },
                { industryName: 'Biotechnology', name: 'Biotechnology', id: 3 },
                { industryName: 'Pharmaceuticals', name: 'Pharmaceuticals', id: 4 },
                { industryName: 'Healthcare', name: 'Healthcare', id: 5 }
              ];
              this.industrySuggestions = mockIndustries;
              this.showIndustrySuggestions = true;
              console.log('🔍 Direct API call - Showing mock data:', this.industrySuggestions);
              this.cdr.detectChanges();
            }
          },
          error: (error) => {
            console.error('🔍 Direct API call error:', error);
          }
        });
        
        // Force change detection
        this.cdr.detectChanges();
        console.log('🔍 Change detection triggered for industry input');
      } else {
        // Clear suggestions when input is empty
        this.industrySuggestions = [];
        this.showIndustrySuggestions = false;
        console.log('🔍 Industry input cleared - hiding suggestions');
      }
    }
  }

  onIndustryKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      // Add first suggestion from API results as tag
      if (this.industrySuggestions.length > 0) {
        const firstSuggestion = this.industrySuggestions[0];
        const industryName = firstSuggestion.industryName || firstSuggestion.name;
        if (!this.selectedIndustries.includes(industryName)) {
          this.selectedIndustries.push(industryName);
        }
        this.industryInputValue = '';
        this.showIndustrySuggestions = false;
      }
    }
  }

  onSkillInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.skillsInputValue = target.value;
      
      console.log('🔍 Skills input changed:', target.value);
      console.log('🔍 showSkillSuggestions before:', this.showSkillSuggestions);
      
      // Show suggestions when user starts typing
      if (target.value.trim().length > 0) {
        this.showSkillSuggestions = true;
        
        // Show loading state immediately
        this.skillSuggestions = [
          { skillName: 'Loading...', name: 'Loading...', id: 0 }
        ];
      
        console.log('🔍 showSkillSuggestions after setting true:', this.showSkillSuggestions);
        console.log('🔍 skillSuggestions after setting loading:', this.skillSuggestions);
      
        // Push to subject for debounced API calls (this will handle the API call)
        console.log('🔍 Pushing to skillInput$ subject:', target.value);
        this.skillInput$.next(target.value);
        
        // Also try direct API call as backup (same as industries)
        console.log('🔍 Making direct API call as backup for skills...');
        this.smartApplicationService.searchSkills(target.value).subscribe({
          next: (results) => {
            console.log('🔍 Direct Skills API call results:', results);
            if (results && Array.isArray(results) && results.length > 0) {
              this.skillSuggestions = results;
              this.showSkillSuggestions = true;
              console.log('🔍 Direct Skills API call - Updated skillSuggestions:', this.skillSuggestions);
              this.cdr.detectChanges();
            }
          },
          error: (error) => {
            console.error('🔍 Direct Skills API call error:', error);
          }
        });
        
        // Force change detection
        this.cdr.detectChanges();
        console.log('🔍 Change detection triggered for skills input');
      } else {
        // Clear suggestions when input is empty
        this.skillSuggestions = [];
        this.showSkillSuggestions = false;
        console.log('🔍 Skills input cleared - hiding suggestions');
      }
    }
  }

  onSkillKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      // Add first suggestion from API results as tag
      if (this.skillSuggestions.length > 0) {
        const firstSuggestion = this.skillSuggestions[0];
        const skillName = firstSuggestion.skillName || firstSuggestion.name;
        if (!this.selectedSkills.includes(skillName)) {
          this.selectedSkills.push(skillName);
        }
        this.skillsInputValue = '';
        this.showSkillSuggestions = false;
      }
    }
  }

  onLocationInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.locationInputValue = target.value;
      
      console.log('🔍 Location input changed:', target.value);
      console.log('🔍 showLocationSuggestions before:', this.showLocationSuggestions);
      
      // Show suggestions when user starts typing
      if (target.value.trim().length > 0) {
        this.showLocationSuggestions = true;
        
        // Show loading state immediately
        this.locationSuggestions = [
          { city: 'Loading...', country: '', name: 'Loading...', id: 0 }
        ];
      
        console.log('🔍 showLocationSuggestions after setting true:', this.showLocationSuggestions);
        console.log('🔍 locationSuggestions after setting loading:', this.locationSuggestions);
      
        // Push to subject for debounced API calls (this will handle the API call)
        console.log('🔍 Pushing to locationInput$ subject:', target.value);
        this.locationInput$.next(target.value);
        
        // Also try direct API call as backup (same as industries and skills)
        console.log('🔍 Making direct API call as backup for locations...');
        this.smartApplicationService.searchLocations(target.value).subscribe({
          next: (results) => {
            console.log('🔍 Direct Locations API call results:', results);
            if (results && Array.isArray(results) && results.length > 0) {
              this.locationSuggestions = results;
              this.showLocationSuggestions = true;
              console.log('🔍 Direct Locations API call - Updated locationSuggestions:', this.locationSuggestions);
              this.cdr.detectChanges();
            }
          },
          error: (error) => {
            console.error('🔍 Direct Locations API call error:', error);
          }
        });
        
        // Force change detection
        this.cdr.detectChanges();
        console.log('🔍 Change detection triggered for location input');
      } else {
        // Clear suggestions when input is empty
        this.locationSuggestions = [];
        this.showLocationSuggestions = false;
        console.log('🔍 Location input cleared - hiding suggestions');
      }
    }
  }

  onLocationKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      // Add first suggestion from API results as tag
      if (this.locationSuggestions.length > 0) {
        const firstSuggestion = this.locationSuggestions[0];
        const locationName = firstSuggestion.city && firstSuggestion.country 
          ? `${firstSuggestion.city}, ${firstSuggestion.country}` 
          : firstSuggestion.name;
        if (!this.selectedLocations.includes(locationName)) {
          this.selectedLocations.push(locationName);
        }
        this.locationInputValue = '';
        this.showLocationSuggestions = false;
      }
    }
  }

  // Input focus handler with auto-enter logic
  onInputFocus(fieldType: string) {
    console.log('🎯 Input focused:', fieldType);
    
    // Show suggestions immediately when input is focused
    switch (fieldType) {
      case 'industry':
        this.showIndustrySuggestions = true;
        console.log('🎯 Showing industries in dropdown:', this.industrySuggestions);
        console.log('🎯 showIndustrySuggestions set to:', this.showIndustrySuggestions);
        console.log('🎯 industrySuggestions length:', this.industrySuggestions.length);
        // If no suggestions, trigger a search with current input value
        if (this.industrySuggestions.length === 0 && this.industryInputValue.trim().length > 0) {
          this.industryInput$.next(this.industryInputValue);
        }
        break;
      case 'skills':
        this.showSkillSuggestions = true;
        console.log('🎯 Showing skills in dropdown:', this.skillSuggestions);
        console.log('🎯 showSkillSuggestions set to:', this.showSkillSuggestions);
        console.log('🎯 skillSuggestions length:', this.skillSuggestions.length);
        // If no suggestions, trigger a search with current input value
        if (this.skillSuggestions.length === 0 && this.skillsInputValue.trim().length > 0) {
          this.skillInput$.next(this.skillsInputValue);
        }
        break;
      case 'location':
        this.showLocationSuggestions = true;
        console.log('🎯 Showing locations in dropdown:', this.locationSuggestions);
        console.log('🎯 showLocationSuggestions set to:', this.showLocationSuggestions);
        console.log('🎯 locationSuggestions length:', this.locationSuggestions.length);
        // If no suggestions, trigger a search with current input value
        if (this.locationSuggestions.length === 0 && this.locationInputValue.trim().length > 0) {
          this.locationInput$.next(this.locationInputValue);
        }
        break;
    }
    
    this.cdr.detectChanges();
  }

  // Clear input functionality
  clearInput(fieldType: string) {
    console.log('🎯 Clearing input:', fieldType);
    
    switch (fieldType) {
      case 'industry':
        this.industryInputValue = '';
        this.industrySuggestions = [];
        this.showIndustrySuggestions = false;
        break;
      case 'skills':
        this.skillsInputValue = '';
        this.skillSuggestions = [];
        this.showSkillSuggestions = false;
        break;
      case 'location':
        this.locationInputValue = '';
        this.locationSuggestions = [];
        this.showLocationSuggestions = false;
        break;
    }
    
    // Focus back to the input field
    setTimeout(() => {
      const inputElement = document.getElementById(fieldType) as HTMLInputElement;
      if (inputElement) {
        inputElement.focus();
      }
    }, 100);
    
    this.cdr.detectChanges();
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
    
    // If there are suggestions and user pressed Enter, select the first suggestion
    if (this.skillSuggestions.length > 0 && this.showSkillSuggestions) {
      // Filter out loading state
      const validSuggestions = this.skillSuggestions.filter(s => 
        s.skillName !== 'Loading...' && s.name !== 'Loading...'
      );
      
      if (validSuggestions.length > 0) {
        const firstSuggestion = validSuggestions[0];
      this.onSkillSuggestionClick(firstSuggestion);
      console.log('✅ Skill added via Enter key (first suggestion):', firstSuggestion.skillName || firstSuggestion.name);
      } else if (value) {
        // If only loading state, add the typed value
        this.addSkillFromValue(value);
        this.skillsInputValue = '';
        this.showSkillSuggestions = false;
        this.skillSuggestions = [];
        console.log('✅ Skill added via Enter key (typed value):', value);
      }
    } else if (value) {
      // If no suggestions, add the typed value
      this.addSkillFromValue(value);
      this.skillsInputValue = '';
      // Hide suggestions after adding
      this.showSkillSuggestions = false;
      this.skillSuggestions = [];
      console.log('✅ Skill added via Enter key (typed value):', value);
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
    
    // If there are suggestions and user pressed Enter, select the first suggestion
    if (this.locationSuggestions.length > 0 && this.showLocationSuggestions) {
      // Filter out loading state
      const validSuggestions = this.locationSuggestions.filter(s => 
        s.city !== 'Loading...' && s.name !== 'Loading...'
      );
      
      if (validSuggestions.length > 0) {
        const firstSuggestion = validSuggestions[0];
      this.onLocationSuggestionClick(firstSuggestion);
      console.log('✅ Location added via Enter key (first suggestion):', firstSuggestion.city && firstSuggestion.country ? (firstSuggestion.city + ', ' + firstSuggestion.country) : firstSuggestion.name);
      } else if (value) {
        // If only loading state, add the typed value
        this.addLocationFromValue(value);
        this.locationInputValue = '';
        this.showLocationSuggestions = false;
        this.locationSuggestions = [];
        console.log('✅ Location added via Enter key (typed value):', value);
      }
    } else if (value) {
      // If no suggestions, add the typed value
      this.addLocationFromValue(value);
      this.locationInputValue = '';
      // Hide suggestions after adding
      this.showLocationSuggestions = false;
      this.locationSuggestions = [];
      console.log('✅ Location added via Enter key (typed value):', value);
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

  private forcePopulateFromSmartApplicationData() {
    console.log('🎯 forcePopulateFromSmartApplicationData called');
    console.log('🎯 smartApplicationData:', this.smartApplicationData);
    
    if (this.smartApplicationData && this.smartApplicationData.result) {
      const data = this.smartApplicationData.result;
      
      // FORCE POPULATE INDUSTRIES AS SELECTED TAGS
      if (data.smartApplicationIndustries && data.smartApplicationIndustries.length > 0) {
        this.selectedIndustries = data.smartApplicationIndustries.map(industry => industry.name);
        console.log('🎯 FORCED Industries tags populated:', this.selectedIndustries);
        console.log('🎯 Industries count:', this.selectedIndustries.length);
      }
      
      // FORCE POPULATE SKILLS AS SELECTED TAGS
      if (data.smartApplicationSkills && data.smartApplicationSkills.length > 0) {
        this.selectedSkills = data.smartApplicationSkills.map(skill => skill.name);
        console.log('🎯 FORCED Skills tags populated:', this.selectedSkills);
        console.log('🎯 Skills count:', this.selectedSkills.length);
      }
      
      // FORCE POPULATE LOCATIONS AS SELECTED TAGS
      if (data.smartApplicationLocations && data.smartApplicationLocations.length > 0) {
        this.selectedLocations = data.smartApplicationLocations.map(location => location.name);
        console.log('🎯 FORCED Locations tags populated:', this.selectedLocations);
        console.log('🎯 Locations count:', this.selectedLocations.length);
      }
      
      // DO NOT force show dropdowns - let typing trigger debouncing API calls
      this.showIndustrySuggestions = false;
      this.showSkillSuggestions = false;
      this.showLocationSuggestions = false;
      
      console.log('🎯 Dropdowns kept hidden - will show on typing');
      console.log('🎯 Final counts - Industries:', this.selectedIndustries.length, 'Skills:', this.selectedSkills.length, 'Locations:', this.selectedLocations.length);
    } else {
      console.log('⚠️ No smartApplicationData found, keeping arrays empty for API search');
      // Keep arrays empty - let API search populate them
      this.industrySuggestions = [];
      this.skillSuggestions = [];
      this.locationSuggestions = [];
    }
  }

  // Auto-populate data when job title changes
  autoPopulateDataForJobTitle(jobTitle: string) {
    console.log('🎯 Auto-populating data for job title:', jobTitle);
    
    // Extract keywords from job title
    const keywords = this.extractSearchKeywords(jobTitle);
    console.log('🎯 Extracted keywords:', keywords);
    
    // Also try with industry and location specific keywords
    const industryKeywords = this.extractIndustryKeywords(jobTitle);
    const locationKeywords = this.extractLocationKeywords(jobTitle);
    console.log('🎯 Industry keywords:', industryKeywords);
    console.log('🎯 Location keywords:', locationKeywords);
    
    // Auto-populate skills based on job title
    console.log('🎯 Calling searchSkillsWithKeywords...');
    this.searchSkillsWithKeywords(keywords, 0);
    
    // Auto-populate industries based on job title  
    console.log('🎯 Calling searchIndustriesWithKeywords...');
    // If no industry keywords found, use general keywords
    const finalIndustryKeywords = industryKeywords.length > 0 ? industryKeywords : keywords;
    this.searchIndustriesWithKeywords(finalIndustryKeywords, 0);
    
    // Auto-populate locations based on job title
    console.log('🎯 Calling searchLocationsWithKeywords...');
    // If no location keywords found, use general keywords
    const finalLocationKeywords = locationKeywords.length > 0 ? locationKeywords : keywords;
    this.searchLocationsWithKeywords(finalLocationKeywords, 0);
  }

  // Handle job title input changes - use debounced API calls
  onJobTitleChange() {
    console.log('🎯 Job title changed by user:', this.formData.jobTitle);
    console.log('🎯 Job title length:', this.formData.jobTitle?.length);
    console.log('🎯 Job title trimmed:', this.formData.jobTitle?.trim());
    
    if (this.formData.jobTitle && this.formData.jobTitle.trim()) {
      console.log('🔍 Job title is valid, calling API...');
      
      // Since Smart Application API is failing, use individual APIs that are working
      console.log('🔑 SET PREFERENCE MANUAL: Smart Application API is failing, using individual APIs...');
      console.log('🔑 SET PREFERENCE MANUAL: Job title:', this.formData.jobTitle);
      
      // Use the working APIs to populate form data
      this.populateFormWithWorkingAPIs(this.formData.jobTitle);
    } else {
      console.log('⚠️ Job title is empty or invalid - clearing form data');
      // Clear form data if job title is empty
      this.selectedIndustries = [];
      this.selectedSkills = [];
      this.selectedLocations = [];
      this.industrySuggestions = [];
      this.skillSuggestions = [];
      this.locationSuggestions = [];
      this.formData.coverLetter = '';
    }
  }

  // Force populate form with API data - specifically for job title changes
  private forcePopulateFormWithApiData(apiResponse: any) {
    console.log('🔄 forcePopulateFormWithApiData called with:', apiResponse);
    console.log('🔄 apiResponse exists:', !!apiResponse);
    console.log('🔄 apiResponse.result exists:', !!apiResponse?.result);
    
    if (apiResponse?.result) {
      const data = apiResponse.result;
      console.log('📊 Force populating with data:', data);
      console.log('📊 Data type:', typeof data);
      console.log('📊 Data keys:', Object.keys(data));
      
      // FORCE UPDATE job title
      this.formData.jobTitle = data.jobTitle || this.formData.jobTitle || '';
      console.log('✅ Job title set to:', this.formData.jobTitle);
      
      // FORCE UPDATE cover letter
      if (data.coverLetter && data.coverLetter.trim()) {
        this.formData.coverLetter = data.coverLetter;
        console.log('✅ Cover letter updated from API');
      }
      
      // FORCE UPDATE salary
      this.formData.fromSalary = data.salaryFrom || 80000;
      this.formData.toSalary = data.salaryTo || 150000;
      console.log('✅ Salary updated from API');
      
      // FORCE UPDATE time selections
      this.fromTime = this.parseTimeString(data.timingFrom);
      this.toTime = this.parseTimeString(data.timingTo);
      console.log('✅ Time selections updated from API');
      
      // FORCE UPDATE industries - CLEAR and REPLACE
      console.log('🔄 Processing industries...');
      console.log('🔄 data.smartApplicationIndustries:', data.smartApplicationIndustries);
      console.log('🔄 data.smartApplicationIndustries length:', data.smartApplicationIndustries?.length);
      
      if (data.smartApplicationIndustries && data.smartApplicationIndustries.length > 0) {
        this.selectedIndustries = data.smartApplicationIndustries.map((industry: any) => industry.name);
        console.log('✅ Industries FORCE updated:', this.selectedIndustries);
        console.log('✅ Industries count:', this.selectedIndustries.length);
      } else {
        this.selectedIndustries = [];
        console.log('✅ Industries cleared - no API data');
      }
      
      // FORCE UPDATE skills - CLEAR and REPLACE
      console.log('🔄 Processing skills...');
      console.log('🔄 data.smartApplicationSkills:', data.smartApplicationSkills);
      console.log('🔄 data.smartApplicationSkills length:', data.smartApplicationSkills?.length);
      
      if (data.smartApplicationSkills && data.smartApplicationSkills.length > 0) {
        this.selectedSkills = data.smartApplicationSkills.map((skill: any) => skill.name);
        console.log('✅ Skills FORCE updated:', this.selectedSkills);
        console.log('✅ Skills count:', this.selectedSkills.length);
      } else {
        this.selectedSkills = [];
        console.log('✅ Skills cleared - no API data');
      }
      
      // FORCE UPDATE locations - CLEAR and REPLACE
      console.log('🔄 Processing locations...');
      console.log('🔄 data.smartApplicationLocations:', data.smartApplicationLocations);
      console.log('🔄 data.smartApplicationLocations length:', data.smartApplicationLocations?.length);
      
      if (data.smartApplicationLocations && data.smartApplicationLocations.length > 0) {
        this.selectedLocations = data.smartApplicationLocations.map((location: any) => location.name);
        console.log('✅ Locations FORCE updated:', this.selectedLocations);
        console.log('✅ Locations count:', this.selectedLocations.length);
      } else {
        this.selectedLocations = [];
        console.log('✅ Locations cleared - no API data');
      }
      
      // FORCE UPDATE job types
      this.formData.jobTypes = {
        fullTime: data.smartApplicationJobTypes?.includes('Full-time') ?? true,
        partTime: data.smartApplicationJobTypes?.includes('Part-time') ?? false,
        contract: data.smartApplicationJobTypes?.includes('Contract') ?? false,
        internship: data.smartApplicationJobTypes?.includes('Internship') ?? false
      };
      console.log('✅ Job types updated from API');
      
      // FORCE UPDATE workplace types
      this.formData.workplaceTypes = {
        onsite: data.smartApplicationWorkplaceTypes?.includes('On-site') ?? false,
        remote: data.smartApplicationWorkplaceTypes?.includes('Remote') ?? true,
        hybrid: data.smartApplicationWorkplaceTypes?.includes('Hybrid') ?? true
      };
      console.log('✅ Workplace types updated from API');
      
      // FORCE change detection to update UI
      this.cdr.detectChanges();
      console.log('✅ Force change detection triggered');
      
      // FORCE another change detection after a small delay
      setTimeout(() => {
        this.cdr.detectChanges();
        console.log('✅ Final force change detection completed');
        
        // DEBUG: Check final state
        console.log('🔍 FINAL STATE CHECK:');
        console.log('🔍 selectedIndustries:', this.selectedIndustries);
        console.log('🔍 selectedSkills:', this.selectedSkills);
        console.log('🔍 selectedLocations:', this.selectedLocations);
        console.log('🔍 coverLetter length:', this.formData.coverLetter?.length);
      }, 100);
    } else {
      console.log('❌ No API response result found - cannot populate form');
    }
  }

  // Use working APIs to populate form data for Set Preference Manual
  private populateFormWithWorkingAPIs(jobTitle: string) {
    console.log('🔄 SET PREFERENCE MANUAL: Using working APIs to populate form...');
    
    // Extract keywords from job title for API calls
    const keywords = this.extractSearchKeywords(jobTitle);
    console.log('🔍 SET PREFERENCE MANUAL: Extracted keywords:', keywords);
    
    // Create a cover letter based on job title
    this.formData.coverLetter = `Dear Hiring Manager,\n\nI am writing to express my keen interest in the ${jobTitle} position. With my experience and skills, I am confident I can contribute to your team.\n\nBest regards,\nJohn Doe`;
    console.log('✅ SET PREFERENCE MANUAL: Cover letter created');
    
    // Use the working Skills API
    console.log('🔍 SET PREFERENCE MANUAL: Calling Skills API...');
    this.smartApplicationService.searchSkills(jobTitle).subscribe({
      next: (skills) => {
        console.log('✅ SET PREFERENCE MANUAL: Skills API success:', skills);
        if (skills && skills.length > 0) {
          this.selectedSkills = skills.map((skill: any) => skill.skillName || skill.name);
          console.log('✅ SET PREFERENCE MANUAL: Skills populated:', this.selectedSkills);
        }
      },
      error: (error) => {
        console.error('❌ SET PREFERENCE MANUAL: Skills API error:', error);
      }
    });
    
    // Use the working Industries API
    console.log('🔍 SET PREFERENCE MANUAL: Calling Industries API...');
    this.smartApplicationService.searchIndustries(jobTitle).subscribe({
      next: (industries) => {
        console.log('✅ SET PREFERENCE MANUAL: Industries API success:', industries);
        if (industries && industries.length > 0) {
          this.selectedIndustries = industries.map((industry: any) => industry.industryName || industry.name);
          console.log('✅ SET PREFERENCE MANUAL: Industries populated:', this.selectedIndustries);
        }
      },
      error: (error) => {
        console.error('❌ SET PREFERENCE MANUAL: Industries API error:', error);
      }
    });
    
    // Use the working Locations API
    console.log('🔍 SET PREFERENCE MANUAL: Calling Locations API...');
    this.smartApplicationService.searchLocations('Karachi').subscribe({
      next: (locations) => {
        console.log('✅ SET PREFERENCE MANUAL: Locations API success:', locations);
        if (locations && locations.length > 0) {
          this.selectedLocations = locations.map((location: any) => 
            location.city && location.country ? `${location.city}, ${location.country}` : location.name
          );
          console.log('✅ SET PREFERENCE MANUAL: Locations populated:', this.selectedLocations);
        }
      },
      error: (error) => {
        console.error('❌ SET PREFERENCE MANUAL: Locations API error:', error);
      }
    });
    
    // Set default values for other fields
    this.formData.fromSalary = 80000;
    this.formData.toSalary = 120000;
    this.fromTime = { hour: 9, minute: 0, meridiem: 'AM' };
    this.toTime = { hour: 6, minute: 0, meridiem: 'PM' };
    this.formData.jobTypes = {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    };
    this.formData.workplaceTypes = {
      onsite: false,
      remote: true,
      hybrid: true
    };
    
    console.log('✅ SET PREFERENCE MANUAL: Form populated with working APIs data');
    
    // Force change detection
    this.cdr.detectChanges();
    setTimeout(() => {
      this.cdr.detectChanges();
      console.log('🔍 SET PREFERENCE MANUAL: Final form state:');
      console.log('🔍 selectedIndustries:', this.selectedIndustries);
      console.log('🔍 selectedSkills:', this.selectedSkills);
      console.log('🔍 selectedLocations:', this.selectedLocations);
      console.log('🔍 coverLetter length:', this.formData.coverLetter?.length);
    }, 1000);
  }


  forceShowDropdowns() {
    console.log('🧪 Force showing all dropdowns...');
    
    // Force show industry dropdown
    this.industrySuggestions = [
      { industryName: 'Test Industry 1', name: 'Test Industry 1', id: 1 },
      { industryName: 'Test Industry 2', name: 'Test Industry 2', id: 2 }
    ];
    this.showIndustrySuggestions = true;
    console.log('🧪 Force show industry dropdown:', this.showIndustrySuggestions);
    console.log('🧪 Industry suggestions:', this.industrySuggestions);
    
    // Force show skills dropdown
    this.skillSuggestions = [
      { skillName: 'Test Skill 1', name: 'Test Skill 1', id: 1 },
      { skillName: 'Test Skill 2', name: 'Test Skill 2', id: 2 }
    ];
    this.showSkillSuggestions = true;
    console.log('🧪 Force show skills dropdown:', this.showSkillSuggestions);
    console.log('🧪 Skill suggestions:', this.skillSuggestions);
    
    // Force show location dropdown
    this.locationSuggestions = [
      { city: 'Test City 1', country: 'Test Country', name: 'Test City 1', id: 1 },
      { city: 'Test City 2', country: 'Test Country', name: 'Test City 2', id: 2 }
    ];
    this.showLocationSuggestions = true;
    console.log('🧪 Force show location dropdown:', this.showLocationSuggestions);
    console.log('🧪 Location suggestions:', this.locationSuggestions);
    
    this.cdr.detectChanges();
    console.log('🧪 All dropdowns should now be visible');
    
    // Force another change detection after a delay
    setTimeout(() => {
      this.cdr.detectChanges();
      console.log('🧪 Final change detection completed');
    }, 100);
  }

  testAPICalls() {
    console.log('🧪 Testing API calls directly...');
    
    // Test Industries API
    console.log('🧪 Testing Industries API...');
    this.smartApplicationService.searchIndustries('Technology').subscribe({
      next: (results) => {
        console.log('🧪 Industries API Success:', results);
        console.log('🧪 Industries API Success type:', typeof results);
        console.log('🧪 Industries API Success length:', results?.length);
        if (results && Array.isArray(results) && results.length > 0) {
          this.industrySuggestions = results;
          this.showIndustrySuggestions = true;
          console.log('🧪 Industries dropdown should now show with real data');
          this.cdr.detectChanges();
        } else {
          console.log('🧪 Industries API returned no data');
          // Show mock data for testing
          this.industrySuggestions = [
            { industryName: 'Technology', name: 'Technology', id: 1 },
            { industryName: 'Software Development', name: 'Software Development', id: 2 },
            { industryName: 'Information Technology', name: 'Information Technology', id: 3 }
          ];
          this.showIndustrySuggestions = true;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('🧪 Industries API Error:', error);
        console.error('🧪 Industries API Error status:', error.status);
        console.error('🧪 Industries API Error message:', error.message);
        // Show mock data when API fails
        this.industrySuggestions = [
          { industryName: 'Technology', name: 'Technology', id: 1 },
          { industryName: 'Software Development', name: 'Software Development', id: 2 },
          { industryName: 'Information Technology', name: 'Information Technology', id: 3 }
        ];
        this.showIndustrySuggestions = true;
        this.cdr.detectChanges();
      }
    });
    
    // Test Skills API
    console.log('🧪 Testing Skills API...');
    this.smartApplicationService.searchSkills('React').subscribe({
      next: (results) => {
        console.log('🧪 Skills API Success:', results);
        console.log('🧪 Skills API Success type:', typeof results);
        console.log('🧪 Skills API Success length:', results?.length);
        if (results && Array.isArray(results) && results.length > 0) {
          this.skillSuggestions = results;
          this.showSkillSuggestions = true;
          console.log('🧪 Skills dropdown should now show with real data');
          this.cdr.detectChanges();
        } else {
          console.log('🧪 Skills API returned no data');
          // Show mock data for testing
          this.skillSuggestions = [
            { skillName: 'React', name: 'React', id: 1 },
            { skillName: 'JavaScript', name: 'JavaScript', id: 2 },
            { skillName: 'TypeScript', name: 'TypeScript', id: 3 }
          ];
          this.showSkillSuggestions = true;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('🧪 Skills API Error:', error);
        console.error('🧪 Skills API Error status:', error.status);
        console.error('🧪 Skills API Error message:', error.message);
        // Show mock data when API fails
        this.skillSuggestions = [
          { skillName: 'React', name: 'React', id: 1 },
          { skillName: 'JavaScript', name: 'JavaScript', id: 2 },
          { skillName: 'TypeScript', name: 'TypeScript', id: 3 }
        ];
        this.showSkillSuggestions = true;
        this.cdr.detectChanges();
      }
    });
    
    // Test Locations API
    console.log('🧪 Testing Locations API...');
    this.smartApplicationService.searchLocations('Karachi').subscribe({
      next: (results) => {
        console.log('🧪 Locations API Success:', results);
        console.log('🧪 Locations API Success type:', typeof results);
        console.log('🧪 Locations API Success length:', results?.length);
        if (results && Array.isArray(results) && results.length > 0) {
          this.locationSuggestions = results;
          this.showLocationSuggestions = true;
          console.log('🧪 Locations dropdown should now show with real data');
          this.cdr.detectChanges();
        } else {
          console.log('🧪 Locations API returned no data');
          // Show mock data for testing
          this.locationSuggestions = [
            { city: 'Karachi', country: 'Pakistan', name: 'Karachi, Pakistan', id: 1 },
            { city: 'Lahore', country: 'Pakistan', name: 'Lahore, Pakistan', id: 2 },
            { city: 'Islamabad', country: 'Pakistan', name: 'Islamabad, Pakistan', id: 3 }
          ];
          this.showLocationSuggestions = true;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('🧪 Locations API Error:', error);
        console.error('🧪 Locations API Error status:', error.status);
        console.error('🧪 Locations API Error message:', error.message);
        // Show mock data when API fails
        this.locationSuggestions = [
          { city: 'Karachi', country: 'Pakistan', name: 'Karachi, Pakistan', id: 1 },
          { city: 'Lahore', country: 'Pakistan', name: 'Lahore, Pakistan', id: 2 },
          { city: 'Islamabad', country: 'Pakistan', name: 'Islamabad, Pakistan', id: 3 }
        ];
        this.showLocationSuggestions = true;
        this.cdr.detectChanges();
      }
    });
  }

}
