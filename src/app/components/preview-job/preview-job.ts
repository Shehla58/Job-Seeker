import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-preview-job-opening',
  templateUrl: './preview-job.html',
  styleUrls: ['./preview-job.scss'],
  imports: [CommonModule],
  standalone: true
})
export class PreviewJobOpeningComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Animation states
  isAnimatingText = false;
  isAnimatingSkills = false;
  showSuccessTransition = false;

  // Animated content
  animatedText = '';
  animatedSkills: string[] = [];

  // Job data - EXACT from video
  job = {
    companyLogoText: 'TC',
    posting: {
      title: 'Senior Frontend Developer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120,000 - $150,000',
      postedDate: '2024-01-15',
      expiresIn: '30 days'
    },
    details: {
      description: 'We are seeking a talented Senior Frontend Developer to join our dynamic team. You will be responsible for building and maintaining high-quality web applications using modern technologies. The ideal candidate should have strong expertise in Angular, React, and TypeScript, with a passion for creating exceptional user experiences. You will collaborate with cross-functional teams to deliver innovative solutions that drive business growth.'
    },
    qualifications: {
      skills: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SASS/SCSS', 'Git', 'REST APIs', 'GraphQL', 'Webpack', 'Jest', 'Cypress', 'Responsive Design', 'UI/UX Principles']
    }
  };

  // Hiring steps - EXACT from video
  hiringSteps = [
    {
      number: 1,
      label: 'Job Invite',
      description: 'Initial job posting and candidate screening',
      expirationDays: 7,
      status: 'active'
    },
    {
      number: 2,
      label: 'Initial Call',
      description: 'Phone interview with HR and technical lead',
      expirationDays: 5,
      status: 'pending'
    },
    {
      number: 3,
      label: 'Interview',
      description: 'Technical interview with development team',
      expirationDays: 3,
      interviewType: 'Technical',
      slots: [
        { date: '2024-02-01', time: '10:00 AM', available: true },
        { date: '2024-02-01', time: '2:00 PM', available: true },
        { date: '2024-02-02', time: '11:00 AM', available: false },
        { date: '2024-02-02', time: '3:00 PM', available: true }
      ]
    },
    {
      number: 4,
      label: 'Assessment',
      description: 'Coding challenge and project review',
      expirationDays: 7,
      document: 'Technical Assessment.pdf'
    }
  ];

  hiringOpen = false;

  ngOnInit() {
    // Start animation after component loads
    setTimeout(() => {
      this.startTextAnimation();
    }, 500);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // EXACT animation sequence from video - Line by line alternating
  startTextAnimation() {
    this.isAnimatingText = true;
    this.isAnimatingSkills = true;
    
    // Reset animated content
    this.animatedText = '';
    this.animatedSkills = [];
    
    // Split description into lines for EXACT video sequence
    const descriptionLines = [
      'We are seeking a talented Senior Frontend Developer to join our dynamic team.',
      'You will be responsible for building and maintaining high-quality web applications using modern technologies.',
      'The ideal candidate should have strong expertise in Angular, React, and TypeScript, with a passion for creating exceptional user experiences.',
      'You will collaborate with cross-functional teams to deliver innovative solutions that drive business growth.'
    ];
    
    // Split skills into lines for EXACT video sequence
    const skillLines = [
      ['Angular', 'React', 'TypeScript', 'JavaScript'],
      ['HTML5', 'CSS3', 'SASS/SCSS', 'Git'],
      ['REST APIs', 'GraphQL', 'Webpack', 'Jest'],
      ['Cypress', 'Responsive Design', 'UI/UX Principles']
    ];
    
    let currentLineIndex = 0;
    
    const animateNextLine = () => {
      if (currentLineIndex < descriptionLines.length) {
        // Animate description line
        const descriptionLine = descriptionLines[currentLineIndex];
        let charIndex = 0;
        
        const animateDescriptionChar = () => {
          if (charIndex < descriptionLine.length) {
            this.animatedText += descriptionLine[charIndex];
            charIndex++;
            setTimeout(animateDescriptionChar, 20); // EXACT speed from video
          } else {
            // Add line break
            this.animatedText += '\n';
            
            // Immediately animate corresponding skills line
            const skillsLine = skillLines[currentLineIndex];
            let skillIndex = 0;
            
            const animateSkillsLine = () => {
              if (skillIndex < skillsLine.length) {
                setTimeout(() => {
                  this.animatedSkills.push(skillsLine[skillIndex]);
                  skillIndex++;
                  animateSkillsLine();
                }, 60); // EXACT stagger timing from video
              } else {
                // Move to next line pair
                currentLineIndex++;
                setTimeout(animateNextLine, 200); // EXACT pause from video
              }
            };
            
            animateSkillsLine();
          }
        };
        
        animateDescriptionChar();
      } else {
        // Animation complete
        setTimeout(() => {
          this.isAnimatingText = false;
          this.isAnimatingSkills = false;
        }, 300);
      }
    };
    
    animateNextLine();
  }

  // AWESOME confirm button animation from video
  onConfirm() {
    this.showSuccessTransition = true;
    
    // Keep success screen visible for EXACT duration from video
    setTimeout(() => {
      // Don't revert back - keep success screen as shown in video
      // this.showSuccessTransition = false;
    }, 5000);
  }

  // Missing methods for template
  onBack() {
    console.log('Back button clicked');
  }

  onEdit() {
    console.log('Edit button clicked');
  }

  toggleDarkMode() {
    console.log('Dark mode toggled');
  }

  downloadAssessment() {
    console.log('Download assessment');
  }

  toggleHiringOpen() {
    this.hiringOpen = !this.hiringOpen;
  }
}