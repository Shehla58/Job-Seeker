import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request.html',
  styleUrls: ['./request.scss']
})
export class RequestComponent {
  jobSearch = '';
  isDarkMode = true;
  profileImg: string | null = null; // set to 'assets/images/profile.jpg' if you have it

  constructor(private router: Router) {}

  onJobSearch() {
    const query = this.jobSearch.trim();
    if (!query) return;
    console.log('Searching for job:', query);
  }

  onThemeToggle() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  onCreateAppClick() { console.log('Create Smart App clicked'); }
  onAppToggle() { console.log('App toggle changed'); }
  onDeleteClick() { console.log('Delete clicked'); }
  onViewResumeClick() { console.log('View resume clicked'); }
}