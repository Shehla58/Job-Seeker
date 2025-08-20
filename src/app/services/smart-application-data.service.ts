import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface SmartApplicationFormData {
  formData: {
    jobTitle: string;
    coverLetter: string;
    educationLevel: string;
    experienceLevel: string;
    fromSalary: number;
    toSalary: number;
    selectedResume: string;
    activateSmart: boolean;
    jobTypes: {
      fullTime: boolean;
      partTime: boolean;
      contract: boolean;
      internship: boolean;
    };
    workplaceTypes: {
      onsite: boolean;
      remote: boolean;
      hybrid: boolean;
    };
  };
  selectedIndustries: string[];
  selectedSkills: string[];
  selectedLocations: string[];
  fromTime: {
    hour: number;
    minute: number;
    meridiem: string;
  };
  toTime: {
    hour: number;
    minute: number;
    meridiem: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class SmartApplicationDataService {
  private formDataSubject = new BehaviorSubject<SmartApplicationFormData | null>(null);
  public formData$ = this.formDataSubject.asObservable();

  /**
   * Store form data from create component
   */
  storeFormData(data: SmartApplicationFormData): void {
    console.log('Storing form data in service:', data);
    this.formDataSubject.next(data);
  }

  /**
   * Get current form data
   */
  getFormData(): SmartApplicationFormData | null {
    return this.formDataSubject.value;
  }

  /**
   * Clear stored data
   */
  clearFormData(): void {
    this.formDataSubject.next(null);
  }
}


