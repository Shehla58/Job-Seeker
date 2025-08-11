// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-generate-smart-application',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './generate-smart-application.html',
//   styleUrls: ['./generate-smart-application.scss']
// })
// export class GenerateSmartApplicationComponent implements OnInit {
//   ngOnInit(): void {}

//   onThemeToggle(): void {
//     document.body.classList.toggle('dark-mode');
//   }

//   onCreateAppClick(): void {
//     console.log('Create Smart App clicked');
//   }

//   onAppToggle(): void {
//     console.log('App toggle clicked');
//   }

//   onDeleteClick(): void {
//     console.log('Delete application clicked');
//   }

//   onViewResumeClick(): void {
//     console.log('View resume clicked');
//   }

//   onTagClick(tag: string, type: string): void {
//     console.log(`${type} tag clicked: ${tag}`);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-generate-smart-application',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './generate-smart-application.html',
  styleUrls: ['./generate-smart-application.scss']
})
export class GenerateSmartApplicationComponent implements OnInit {
  ngOnInit(): void {}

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
}