import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-preview-job-opening',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preview-job.html',
  styleUrls: ['./preview-job.scss']
})
export class PreviewJobOpeningComponent {
  jobPreview = {
    title: 'Senior Software Engineer',
    company: 'TechCorp Solutions',
    location: 'San Francisco, CA',
    type: 'Full Time',
    description: 'We are looking for a Senior Software Engineer to join our dynamic team. You will be responsible for developing high-quality software solutions, collaborating with cross-functional teams, and contributing to the overall technical architecture of our products. This role offers the opportunity to work on cutting-edge technologies and make a significant impact on our growing platform.',
    requirements: [
      '5+ years of experience in software development',
      'Proficiency in JavaScript, Python, or Java',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Strong problem-solving skills',
      'Excellent communication abilities',
      'Experience with microservices architecture',
      'Knowledge of CI/CD pipelines',
      'Agile development experience'
    ],
    salary: '$120,000 - $150,000',
    benefits: 'Health, Dental, Vision, 401k, Flexible PTO, Remote Work Options, Professional Development',
    experience: 'Senior Level (6-8 years)',
    skills: ['JavaScript', 'Python', 'AWS', 'Docker', 'Kubernetes', 'Git', 'REST API'],
    postedDate: '2024-01-15'
  };

  publishJob() {
    console.log('Publishing job:', this.jobPreview);
    // Handle job publishing logic
    alert('Job published successfully!');
  }

  editJob() {
    console.log('Editing job:', this.jobPreview);
    // Navigate back to edit form
    this.router.navigate(['/generate-job']);
  }

  constructor(private router: Router) {}
}