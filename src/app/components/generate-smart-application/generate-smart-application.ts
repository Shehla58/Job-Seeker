import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmartApplicationResponse } from '../../services/smart-application.service';
import { SmartApplicationDataService, SmartApplicationFormData } from '../../services/smart-application-data.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-generate-smart-application',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './generate-smart-application.html',
  styleUrls: ['./generate-smart-application.scss']
})
export class GenerateSmartApplicationComponent implements OnInit, OnDestroy {
  @Input() smartApplicationData: SmartApplicationResponse | null = null;
  
  // Stored form data from create component
  storedFormData: SmartApplicationFormData | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(private smartApplicationDataService: SmartApplicationDataService) {}

  ngOnInit(): void {
    console.log('🚀 Generate Smart Application Component initialized');
    
    // Get stored form data from service
    this.storedFormData = this.smartApplicationDataService.getFormData();
    console.log('📥 Generate Smart Application - Initial stored form data:', this.storedFormData);
    console.log('📥 Generate Smart Application - Initial Job Title:', this.storedFormData?.formData?.jobTitle);
    console.log('📥 Generate Smart Application - Initial Industries:', this.storedFormData?.selectedIndustries);
    console.log('📥 Generate Smart Application - Initial Skills:', this.storedFormData?.selectedSkills);
    console.log('📥 Generate Smart Application - Initial Times:', this.storedFormData?.fromTime, this.storedFormData?.toTime);
    
    if (this.smartApplicationData) {
      console.log('📥 Generate Smart Application - API data:', this.smartApplicationData);
    }
    
    // Subscribe to form data changes
    this.smartApplicationDataService.formData$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(data => {
      console.log('🔄 Generate Smart Application - Form data updated:', data);
      this.storedFormData = data;
      console.log('✅ Generate Smart Application - Updated stored form data:', this.storedFormData);
      console.log('✅ Generate Smart Application - Updated Job Title:', this.storedFormData?.formData?.jobTitle);
      console.log('✅ Generate Smart Application - Updated Industries:', this.storedFormData?.selectedIndustries);
      console.log('✅ Generate Smart Application - Updated Skills:', this.storedFormData?.selectedSkills);
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onThemeToggle(): void {
    document.body.classList.toggle('dark-mode');
  }

  onCreateAppClick(): void {
    console.log('Create Smart App clicked');
  }

  onAppToggle(): void {
    console.log('App toggle clicked');
  }

  onDeleteClick(): void {
    console.log('Delete application clicked');
  }

  onViewResumeClick(): void {
    console.log('View resume clicked');
  }

  onTagClick(tag: string, type: string): void {
    console.log(`${type} tag clicked: ${tag}`);
  }

  /**
   * Format time for display
   */
  formatTime(time: any): string {
    if (!time) return '9:00 AM - 6:00 PM';
    
    const hour = time.hour || 9;
    const minute = time.minute || 0;
    const meridiem = time.meridiem || 'AM';
    
    return `${hour}:${minute.toString().padStart(2, '0')} ${meridiem}`;
  }
}