// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-create-smart-application',
//   templateUrl: './create-smart-application.html',
//   styleUrls: ['./create-smart-application.scss'],
//   imports: [CommonModule, FormsModule],
//   standalone: true
// })
// export class CreateSmartApplicationComponent implements OnInit {
  
//   // Form data
//   formData = {
//     jobTitle: 'Chief Software Engineer',
//     industry: '',
//     skills: '',
//     educationLevel: "Bachelor's Degree",
//     experienceLevel: '5+ years',
//     location: '',
//     fromTime: '09:00',
//     toTime: '18:00',
//     fromSalary: 80000,
//     toSalary: 150000,
//     jobTypes: {
//       fullTime: true,
//       partTime: false,
//       contract: false,
//       internship: false
//     },
//     workplaceTypes: {
//       onsite: false,
//       remote: true,
//       hybrid: true
//     },
//     activateSmart: true,
//     coverLetter: `As a highly experienced and results-oriented software engineering leader, I am eager to contribute my expertise to a forward-thinking organization. With a proven track record of architecting and delivering complex, scalable software solutions, I am confident in my ability to lead and mentor high-performing engineering teams. My deep understanding of software development methodologies, coupled with passion for innovation, enables me to drive technical excellence and deliver exceptional business outcomes. I am particularly adept at fostering a collaborative and supportive environment where engineers can thrive and reach their full potential. My experience in [mention specific technologies and industries from previous roles] aligns perfectly with the requirements of this position, and I am excited to leverage my skills and knowledge to contribute to your company's success. I am committed to building robust, reliable, and secure software systems that meet the evolving needs of your customers and stakeholders. I am confident that my leadership and technical skills will make a significant impact on your organization.`,
//     selectedResume: 'resume-13.pdf'
//   };

//   // Selected tags
//   selectedIndustries = [
//     'Software Development',
//     'Information Technology',
//     'E-commerce',
//     'Telecommunications',
//     'Financial Services'
//   ];

//   selectedSkills = [
//     'DevOps',
//     'Software Architecture',
//     'Microservices',
//     'Cloud Computing',
//     'Database Management',
//     'Code Review',
//     'Project Management',
//     'Technical Documentation',
//     'Risk Management',
//     'Strategic Planning',
//     'Communication',
//     'Problem-Solving',
//     'agile development',
//     'Software Development Life Cycle (SDLC)',
//     'System Design',
//     'Leadership',
//     'Team Management',
//     'Mentoring',
//     'Budget Management',
//     'Performance Optimization'
//   ];

//   selectedLocations = [
//     'Rawalpindi, Pakistan',
//     'Islamabad, Pakistan',
//     'Taxila, Pakistan',
//     'Murree, Pakistan',
//     'Wah Cantonment, Pakistan',
//     'Islamabad, Pakistan'
//   ];

//   constructor() { }

//   ngOnInit(): void {
//   }

//   // Remove tag from selected items
//   removeIndustry(tag: string): void {
//     const index = this.selectedIndustries.indexOf(tag);
//     if (index > -1) {
//       this.selectedIndustries.splice(index, 1);
//     }
//   }

//   removeSkill(tag: string): void {
//     const index = this.selectedSkills.indexOf(tag);
//     if (index > -1) {
//       this.selectedSkills.splice(index, 1);
//     }
//   }

//   removeLocation(tag: string): void {
//     const index = this.selectedLocations.indexOf(tag);
//     if (index > -1) {
//       this.selectedLocations.splice(index, 1);
//     }
//   }

//   // Add new tag
//   addIndustry(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedIndustries.includes(value)) {
//       this.selectedIndustries.push(value);
//       event.target.value = '';
//     }
//   }

//   addSkill(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedSkills.includes(value)) {
//       this.selectedSkills.push(value);
//       event.target.value = '';
//     }
//   }

//   addLocation(event: any): void {
//     const value = event.target.value.trim();
//     if (value && !this.selectedLocations.includes(value)) {
//       this.selectedLocations.push(value);
//       event.target.value = '';
//     }
//   }

//   // Handle form submission
//   onSubmit(): void {
//     const submissionData = {
//       ...this.formData,
//       industries: this.selectedIndustries,
//       skills: this.selectedSkills,
//       locations: this.selectedLocations
//     };
    
//     console.log('Smart Application submitted:', submissionData);
//     alert('Your Smart Application has been submitted successfully!');
//   }

//   // Handle file upload
//   onFileUpload(event: any): void {
//     const file = event.target.files[0];
//     if (file) {
//       console.log('File uploaded:', file.name);
//       // Handle file upload logic here
//     }
//   }

//   // Handle resume view
//   onViewResume(): void {
//     console.log('Viewing resume:', this.formData.selectedResume);
//     // Handle resume viewing logic here
//   }

//   // Handle upload resume button
//   onUploadResume(): void {
//     const fileInput = document.createElement('input');
//     fileInput.type = 'file';
//     fileInput.accept = '.pdf,.doc,.docx';
//     fileInput.onchange = (event: any) => this.onFileUpload(event);
//     fileInput.click();
//   }

//   // Handle create resume button
//   onCreateResume(): void {
//     console.log('Creating new resume');
//     // Navigate to resume creation page or open modal
//   }

//   // Toggle dark mode
//   onToggleDarkMode(): void {
//     document.body.classList.toggle('dark-mode');
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-smart-application',
  templateUrl: './create-smart-application.html',
  styleUrls: ['./create-smart-application.scss'],
  imports: [CommonModule, FormsModule],
  standalone: true
})
export class CreateSmartApplicationComponent implements OnInit {
  
  // Form data - Exact values from the images
  formData = {
    jobTitle: 'Chief Software Engineer',
    industry: '',
    skills: '',
    educationLevel: "Bachelor's Degree",
    experienceLevel: '1+ years',
    location: '',
    fromTime: '09:00',
    toTime: '18:00',
    fromSalary: 0,
    toSalary: 150000,
    jobTypes: {
      fullTime: true,
      partTime: false,
      contract: false,
      internship: false
    },
    workplaceTypes: {
      onsite: true,
      remote: false,
      hybrid: false
    },
    activateSmart: true,
    coverLetter: `As a highly experienced and results-oriented software engineering leader, I am eager to contribute my expertise to a forward-thinking organization. With a proven track record of architecting and delivering complex, scalable software solutions, I am confident in my ability to lead and mentor high-performing engineering teams. My deep understanding of software development methodologies, coupled with passion for innovation, enables me to drive technical excellence and deliver exceptional business outcomes. I am particularly adept at fostering a collaborative and supportive environment where engineers can thrive and reach their full potential. My experience in [mention specific technologies and industries from previous roles] aligns perfectly with the requirements of this position, and I am excited to leverage my skills and knowledge to contribute to your company's success. I am committed to building robust, reliable, and secure software systems that meet the evolving needs of your customers and stakeholders. I am confident that my leadership and technical skills will make a significant impact on your organization.`,
    selectedResume: 'resume-13.pdf'
  };

  // Selected tags - Exact values from the images
  selectedIndustries = [
    'Software Development',
    'Information Technology',
    'E-commerce',
    'Telecommunications',
    'Financial Services'
  ];

  selectedSkills = [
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

  selectedLocations = [
    'Rawalpindi, Pakistan',
    'Islamabad, Pakistan',
    'Taxila, Pakistan',
    'Murree, Pakistan',
    'Wah Cantonment, Pakistan',
    'Islamabad, Pakistan'
  ];

  constructor() { }

  ngOnInit(): void {
  }

  // Remove tag from selected items
  removeIndustry(tag: string): void {
    const index = this.selectedIndustries.indexOf(tag);
    if (index > -1) {
      this.selectedIndustries.splice(index, 1);
    }
  }

  removeSkill(tag: string): void {
    const index = this.selectedSkills.indexOf(tag);
    if (index > -1) {
      this.selectedSkills.splice(index, 1);
    }
  }

  removeLocation(tag: string): void {
    const index = this.selectedLocations.indexOf(tag);
    if (index > -1) {
      this.selectedLocations.splice(index, 1);
    }
  }

  // Add new tag
  addIndustry(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedIndustries.includes(value)) {
      this.selectedIndustries.push(value);
      event.target.value = '';
    }
  }

  addSkill(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedSkills.includes(value)) {
      this.selectedSkills.push(value);
      event.target.value = '';
    }
  }

  addLocation(event: any): void {
    const value = event.target.value.trim();
    if (value && !this.selectedLocations.includes(value)) {
      this.selectedLocations.push(value);
      event.target.value = '';
    }
  }

  // Handle form submission
  onSubmit(): void {
    const submissionData = {
      ...this.formData,
      industries: this.selectedIndustries,
      skills: this.selectedSkills,
      locations: this.selectedLocations
    };
    
    console.log('Smart Application submitted:', submissionData);
    alert('Your Smart Application has been submitted successfully!');
  }

  // Handle file upload
  onFileUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      console.log('File uploaded:', file.name);
      // Handle file upload logic here
    }
  }

  // Handle resume view
  onViewResume(): void {
    console.log('Viewing resume:', this.formData.selectedResume);
    // Handle resume viewing logic here
  }

  // Handle upload resume button
  onUploadResume(): void {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.doc,.docx';
    fileInput.onchange = (event: any) => this.onFileUpload(event);
    fileInput.click();
  }

  // Handle create resume button
  onCreateResume(): void {
    console.log('Creating new resume');
    // Navigate to resume creation page or open modal
  }

  // Toggle dark mode
  onToggleDarkMode(): void {
    document.body.classList.toggle('dark-mode');
  }
}