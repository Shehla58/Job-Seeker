import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-preview-job-opening',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './preview-job.html',
  styleUrls: ['./preview-job.scss']
})
export class PreviewJobOpeningComponent implements OnInit {
  @Input() jobData: any;

  // Animation states
  isAnimatingText = false;
  isAnimatingSkills = false;
  animatedText = '';
  animatedSkills = '';
  currentTextIndex = 0;
  currentSkillIndex = 0;
  showSuccessTransition = false;

  // Job data - EXACT as shown in images
  job = {
    companyLogoText: 'M',
    posting: {
      title: 'Data Analyst',
      company: 'Merik Solutions',
      location: 'Islamabad, Pakistan',
      type: 'Full-time',
      salary: '$6000',
      experience: '2+ years',
      datePosted: '28/05/2025',
      author: 'Haider Ali',
      status: 'Active'
    },
    details: {
      description: 'We are seeking a highly motivated and skilled Data Analyst to join our growing team at Merik Solutions. As a Data Analyst, you will be responsible for collecting, analyzing, and interpreting large datasets to provide actionable insights and recommendations. You will work closely with stakeholders across various departments to identify opportunities for improvement and drive data-informed decision-making. The ideal candidate will have a strong analytical background, excellent problem-solving skills, and a passion for data.',
      requirements: 'Strong analytical background, excellent problem-solving skills, and a passion for data.',
      benefits: 'Competitive salary, health insurance, professional development opportunities.',
      timings: '9:00 AM - 6:00 PM',
      workplaceType: 'On-site'
    },
    qualifications: {
      skills: ['Python', 'R', 'SQL', 'Data modeling', 'Data mining', 'Data Warehousing', 'Data Governance', 'Data Cleaning', 'Data Visualization', 'Tableau', 'Data Analysis', 'Problem Solving', 'Business Intelligence', 'Communication', 'Statistical Analysis', 'Critical Thinking', 'Data Interpretation', 'Report Writing', 'Power BI', 'ETL', 'Machine Learning (basic)'],
      minimumEducation: 'Bachelor\'s Degree',
      minimumExperience: '2+ years'
    }
  };

  // Hiring steps - EXACT as shown in images
  hiringSteps = [
    {
      title: 'Job Invite',
      description: 'Hello! We invite you to explore the Data Analyst position at Merik Solutions. Your profile aligns well with our requirements. Please consider accepting to learn more!',
      status: 'active',
      expirationDays: '7 Days'
    },
    {
      title: 'Initial Call',
      description: 'Schedule and conduct initial screening calls',
      status: 'pending',
      expirationDays: '7 Days'
    },
    {
      title: 'Interview',
      description: 'Conduct technical and cultural interviews',
      status: 'pending',
      expirationDays: '7 Days',
      interviewType: 'On-site',
      slots: [
        { date: '04/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '05/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '06/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '07/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '08/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '09/06/2025', from: '09:00:00', to: '18:00:00' },
        { date: '10/06/2025', from: '09:00:00', to: '18:00:00' }
      ]
    },
    {
      title: 'Assessment',
      description: 'Please analyze the provided dataset (customer purchase data) and submit a report outlining key trends, insights, and recommendations for improving sales. The report should include data visualizations and a clear explanation of your methodology. Submit your analysis as a PDF document.',
      status: 'pending',
      expirationDays: '7 Days',
      document: 'Assessment.pdf'
    },
    {
      title: 'Job Offer',
      description: 'Complete technical assessments and evaluations',
      status: 'pending'
    }
  ];

  ngOnInit() {
    // Start text animations after a short delay
    setTimeout(() => {
      this.startTextAnimation();
    }, 500);
  }

  startTextAnimation() {
    this.isAnimatingText = true;
    this.isAnimatingSkills = true;
    
    const descriptionLines = this.job.details.description.split('. ');
    const skills = this.job.qualifications.skills;
    
    let lineIndex = 0;
    let skillIndex = 0;
    
    const animateLine = () => {
      if (lineIndex < descriptionLines.length) {
        // Add current line to description
        if (this.animatedText) {
          this.animatedText += '. ' + descriptionLines[lineIndex];
        } else {
          this.animatedText = descriptionLines[lineIndex];
        }
        
        // Add corresponding skill(s) - 2-3 skills per line
        const skillsForThisLine = skills.slice(skillIndex, skillIndex + 2);
        if (skillsForThisLine.length > 0) {
          if (this.animatedSkills) {
            this.animatedSkills += ', ' + skillsForThisLine.join(', ');
          } else {
            this.animatedSkills = skillsForThisLine.join(', ');
          }
          skillIndex += skillsForThisLine.length;
        }
        
        lineIndex++;
        
        // Continue to next line after delay
        setTimeout(animateLine, 800);
      } else {
        // Animation complete
        this.isAnimatingText = false;
        this.isAnimatingSkills = false;
      }
    };
    
    animateLine();
  }

  onBack() {
    console.log('Back clicked');
  }

  onEdit() {
    console.log('Edit clicked');
  }

  onConfirm() {
    this.showSuccessTransition = true;
    setTimeout(() => {
      this.showSuccessTransition = false;
      // Navigate or emit event
      console.log('Job confirmed');
    }, 3000);
  }

  downloadAssessment() {
    console.log('Download assessment clicked');
  }

  toggleHiringOpen() {
    console.log('Toggle hiring open clicked');
  }

  toggleDarkMode() {
    console.log('Toggle dark mode clicked');
  }
}