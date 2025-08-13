
import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-generatejob',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './generatejob.html',
  styleUrls: ['./generatejob.scss']
})
export class GenerateJobComponent implements OnInit {
  jobDescription = '';
  isGeneratingTransition = false;
  currentGenerationStepIndex = 0;
  currentGenerationStep = '';
  generationSteps = [
    'Analyzing job requirements...',
    'Generating job description...',
    'Creating skill requirements...',
    'Setting up hiring process...',
    'Finalizing job opening...'
  ];

  @Output() jobGenerated = new EventEmitter<any>();

  ngOnInit() {
    // Component initialization
  }

  onInputChange() {
    // Handle input changes
  }

  generateJobOpening() {
    if (!this.jobDescription.trim()) return;
    
    this.startGenerationTransition();
  }

  startGenerationTransition() {
    this.isGeneratingTransition = true;
    this.currentGenerationStepIndex = 0;
    this.currentGenerationStep = this.generationSteps[0];

    const interval = setInterval(() => {
      this.currentGenerationStepIndex++;
      
      if (this.currentGenerationStepIndex < this.generationSteps.length) {
        this.currentGenerationStep = this.generationSteps[this.currentGenerationStepIndex];
      } else {
        clearInterval(interval);
        
        // Complete generation after 2 seconds
        setTimeout(() => {
          this.isGeneratingTransition = false;
          this.jobGenerated.emit(this.generatedJobData);
        }, 2000);
      }
    }, 1000);
  }

  createManually() {
    // Handle manual creation
    console.log('Create manually clicked');
  }

  toggleDarkMode() {
    // Handle dark mode toggle
    console.log('Dark mode toggled');
  }

  private get generatedJobData() {
    return {
      title: 'Data Analyst',
      company: 'Merik Solutions',
      location: 'Islamabad, Pakistan',
      description: 'We are seeking a highly motivated and skilled Data Analyst to join our growing team at Merik Solutions. As a Data Analyst, you will be responsible for collecting, analyzing, and interpreting large datasets to provide actionable insights and recommendations.',
      skills: ['Python', 'R', 'SQL', 'Data modeling', 'Data mining', 'Data Warehousing', 'Data Governance', 'Data Cleaning', 'Data Visualization', 'Tableau', 'Data Analysis', 'Problem Solving', 'Business Intelligence', 'Communication', 'Statistical Analysis', 'Critical Thinking', 'Data Interpretation', 'Report Writing', 'power bi', 'etl', 'Machine Learning (basic)'],
      type: 'Full-time',
      salary: '$6000',
      timings: '9:00 AM - 6:00 PM',
      workplaceType: 'On-site'
    };
  }
}