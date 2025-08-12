import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-preview-job-opening',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preview-job.html',
  styleUrls: ['./preview-job.scss']
})
export class PreviewJobOpeningComponent implements OnInit {
  @Input() jobData: any = null;
  
  // Text animation states
  isAnimatingText = true;
  isAnimatingSkills = true;
  currentTextIndex = 0;
  animatedText = '';
  animatedSkills: string[] = [];
  currentSkillIndex = 0;
  
  // Success transition states
  showSuccessTransition = false;
  
  // UI states
  hiringOpen = true;
  
  constructor(private router: Router) {}
  
  ngOnInit() {
    if (this.jobData) {
      this.job = {
        ...this.job,
        title: this.jobData.title,
        company: this.jobData.company,
        location: this.jobData.location,
        description: this.jobData.description,
        skills: this.jobData.skills
      };
    }
    this.startTextAnimation();
  }
  
  startTextAnimation() {
    // Start job description animation
    const fullDescription = this.job.description;
    const words = fullDescription.split(' ');
    let currentWordIndex = 0;
    
    const descriptionInterval = setInterval(() => {
      if (currentWordIndex < words.length) {
        this.animatedText += (currentWordIndex > 0 ? ' ' : '') + words[currentWordIndex];
        currentWordIndex++;
      } else {
        clearInterval(descriptionInterval);
        this.isAnimatingText = false;
        // Start skills animation after description is complete
        this.startSkillsAnimation();
      }
    }, 80); // Show each word every 80ms for faster animation
  }

  startSkillsAnimation() {
    const allSkills = this.job.skills;
    let currentSkillIndex = 0;
    
    const skillsInterval = setInterval(() => {
      if (currentSkillIndex < allSkills.length) {
        this.animatedSkills.push(allSkills[currentSkillIndex]);
        currentSkillIndex++;
      } else {
        clearInterval(skillsInterval);
        this.isAnimatingSkills = false;
      }
    }, 150); // Show each skill every 150ms
  }

  // Top section job identity
  job = {
    companyLogoText: 'M',
    title: 'Data Analyst',
    company: 'Merik Solutions',
    location: 'Islamabad, Pakistan',
    description:
      'We are seeking a highly motivated and skilled Data Analyst to join our growing team at Merik Solutions. As a Data Analyst, you will be responsible for collecting, analyzing, and interpreting large datasets to provide actionable insights and recommendations. You will work closely with stakeholders across various departments to identify opportunities for improvement and drive data-informed decision-making. The ideal candidate will have a strong analytical background, excellent problem-solving skills, and a passion for data.',
    skills: [
      'Python','R','SQL','Data modeling','Data mining','Data Warehousing','Data Governance','Data Cleaning','Data Visualization','Tableau','Data Analysis','Problem Solving','Business Intelligence','Communication','Statistical Analysis','Critical Thinking','Data Interpretation','Report Writing','power bi','etl','Machine Learning (basic)'
    ],
    posting: { date: '28/05/2025', author: 'Haider Ali', status: 'Active' },
    details: { type: 'Full-time', workplace: 'On-site', timings: '9:00 AM - 6:00 PM', salary: '$6000' },
    qualifications: { education: "Bachelor's Degree", experience: '2+ years' }
  } as const;

  hiringSteps = ['Job Invite', 'Initial Call', 'Interview', 'Assessment', 'Job Offer'];

  hiring = {
    jobInvite: {
      expirationDays: 7,
      description:
        'Hello! We invite you to explore the Data Analyst position at Merik Solutions. Your profile aligns well with our requirements. Please consider accepting to learn more!'
    },
    initialCall: { expirationDays: 7 },
    interview: {
      expirationDays: 7,
      type: 'On-site',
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
    assessment: {
      expirationDays: 7,
      document: 'Assessment.pdf',
      description:
        'Please analyze the provided dataset (customer purchase data) and submit a report outlining key trends, insights, and recommendations for improving sales. The report should include data visualizations and a clear explanation of your methodology. Submit your analysis as a PDF document.'
    }
  } as const;

  // Actions
  onBack(): void { history.back(); }
  onEdit(): void { this.router.navigate(['/generate-job']); }
  onConfirm(): void { 
    this.showSuccessTransition = true;
  }
  downloadAssessment(): void { alert('Downloading ' + this.hiring.assessment.document); }
  toggleHiringOpen(): void { this.hiringOpen = !this.hiringOpen; }

  toggleDarkMode(): void {
    document.body.classList.toggle('dark-mode');
  }
}