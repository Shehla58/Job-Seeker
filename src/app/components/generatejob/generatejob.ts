
import { Component, Output, EventEmitter } from '@angular/core';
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
export class GenerateJobComponent {
  @Output() jobGenerated = new EventEmitter<any>();

  // Template-bound fields (fixes NG9 errors)
  jobDescription: string = '';
  isDarkMode: boolean = true;
  isGenerating: boolean = false;
  isGeneratingTransition: boolean = false;
  currentGenerationStepIndex: number = 0;
  currentGenerationStep: string = '';
  
  generationSteps = [
    'Generating Job Details',
    'Generating Requirements', 
    'Generating Hiring Process'
  ];

  // Strongly typed job data to avoid never[] inference on skills
  jobData: {
    title: string;
    company: string;
    location: string;
    type: string;
    description: string;
    requirements: string;
    salary: string;
    benefits: string;
    experience: string;
    skills: string[];
  } = {
    title: '',
    company: '',
    location: '',
    type: '',
    description: '',
    requirements: '',
    salary: '',
    benefits: '',
    experience: '',
    skills: [] as string[]
  };

  availableSkills = [
    'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Node.js',
    'Python', 'Java', 'C#', '.NET', 'PHP', 'Ruby', 'Go', 'Rust',
    'HTML', 'CSS', 'SASS', 'Bootstrap', 'Tailwind CSS',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase',
    'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
    'Git', 'GitHub', 'GitLab', 'CI/CD', 'Jenkins',
    'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum'
  ];

  selectedSkills: string[] = [];

  constructor(private router: Router) {}

  generateJob() {
    if (this.jobData.title && this.jobData.company) {
      console.log('Generating job:', this.jobData);
      // Navigate to preview job page
      this.router.navigate(['/preview-job']);
    }
  }

  toggleSkill(skill: string) {
    const index = this.selectedSkills.indexOf(skill);
    if (index > -1) {
      this.selectedSkills.splice(index, 1);
    } else {
      this.selectedSkills.push(skill);
    }
    this.jobData.skills = [...this.selectedSkills];
  }

  isSkillSelected(skill: string): boolean {
    return this.selectedSkills.includes(skill);
  }

  clearForm() {
    this.jobData = {
      title: '',
      company: '',
      location: '',
      type: '',
      description: '',
      requirements: '',
      salary: '',
      benefits: '',
      experience: '',
      skills: [] as string[]
    };
    this.selectedSkills = [];
  }

  // Methods referenced by template
  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode', this.isDarkMode);
  }

  onInputChange(): void {
    // Auto-resize the textarea smoothly
    const textarea = document.querySelector('.job-description-input') as HTMLTextAreaElement | null;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = Math.max(200, textarea.scrollHeight) + 'px';
  }

  generateJobOpening(): void {
    if (!this.jobDescription || !this.jobDescription.trim()) return;
    this.startGenerationTransition();
  }

  startGenerationTransition(): void {
    this.isGeneratingTransition = true;
    this.currentGenerationStepIndex = 0;
    this.currentGenerationStep = this.generationSteps[0];
    
    const interval = setInterval(() => {
      this.currentGenerationStepIndex++;
      if (this.currentGenerationStepIndex < this.generationSteps.length) {
        this.currentGenerationStep = this.generationSteps[this.currentGenerationStepIndex];
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.isGeneratingTransition = false;
          // Emit sample job data
          const generatedJobData = {
            title: 'Senior Software Engineer',
            company: 'TechCorp Inc.',
            location: 'San Francisco, CA',
            type: 'Full-time',
            description: 'We are looking for a Senior Software Engineer to join our dynamic team...',
            requirements: '5+ years of experience in software development...',
            salary: '$120,000 - $150,000',
            benefits: 'Health insurance, 401k, flexible PTO',
            experience: '5+ years',
            skills: ['JavaScript', 'React', 'Node.js', 'TypeScript']
          };
          this.jobGenerated.emit(generatedJobData);
        }, 1000);
      }
    }, 2000);
  }

  createManually(): void {
    // Navigate to manual creation page if route exists
    try {
      this.router.navigate(['/job-openings/create']);
    } catch {
      console.log('Navigate to manual creation');
    }
  }
}