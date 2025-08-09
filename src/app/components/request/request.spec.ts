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

  constructor(private router: Router) {}

  onJobSearch() {
    if (this.jobSearch.trim()) {
      console.log('Searching for job:', this.jobSearch);
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}