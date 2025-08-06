// import { Routes } from '@angular/router';
// import { SignInComponent } from './component/sign-in/sign-in';
// import { SignUpComponent } from './component/sign-up/sign-up';
// import { RequestComponent } from './request/request.component';
// import { CreateSmartApplicationComponent } from './create-smart-application/create-smart-application';
// import { authGuard } from './auth-guard';
// import { GenerateSmartApplicationComponent } from './components/generate-smart-application/generate-smart-application';
// import { GenerateJob } from './generate-job/generate-job';
// import { PreviewJobOpeningComponent } from './preview-job-opening/preview-job-opening';

// export const routes: Routes = [
//   {
//     path: 'signup',
//     component: SignUpComponent
//   },
//   {
//     path: 'signin',
//     component: SignInComponent
//   },
//   {
//     path: '',
//     redirectTo: 'signup',
//     pathMatch: 'full'
//   },
//   {
//     path: 'req',
//     component: RequestComponent,
//     canActivate: [authGuard],
//     children: [
//       {
//         path: 'smart-applications',
//         component: CreateSmartApplicationComponent
//       },
//       {
//         path: 'generate-smart-application',
//         component: GenerateSmartApplicationComponent
//       },
//       {
//         path: 'create-job-opening',
//         component: GenerateJob
//       },
//       {
//         path: 'preview-job',
//         component: PreviewJobOpeningComponent
//       }
//     ]
//   },
//   // Standalone routes for direct access (with auth guard)
//   {
//     path: 'create-smart-application',
//     component: CreateSmartApplicationComponent,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'generate-smart-application',
//     component: GenerateSmartApplicationComponent,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'generate-job',
//     component: GenerateJob,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'preview-job',
//     component: PreviewJobOpeningComponent,
//     canActivate: [authGuard]
//   }
// ];
// import { Routes } from '@angular/router';
// import { SignInComponent } from './component/sign-in/sign-in';
// import { SignUpComponent } from './component/sign-up/sign-up';
// import { RequestComponent } from './request/request.component';
// import { CreateSmartApplicationComponent } from './create-smart-application/create-smart-application';
// import { authGuard } from './auth-guard';
// import { GenerateSmartApplicationComponent } from './components/generate-smart-application/generate-smart-application';
// import { GenerateJob } from './generate-job/generate-job';
// import { PreviewJobOpeningComponent } from './preview-job-opening/preview-job-opening';

// export const routes: Routes = [
//   {
//     path: 'signup',
//     component: SignUpComponent
//   },
//   {
//     path: 'signin',
//     component: SignInComponent
//   },
//   {
//     path: '',
//     redirectTo: 'signup',
//     pathMatch: 'full'
//   },
//   {
//     path: 'req',
//     component: RequestComponent,
//     canActivate: [authGuard],
//     children: [
//       {
//         path: 'smart-applications',
//         component: CreateSmartApplicationComponent
//       },
//       {
//         path: 'generate-smart-application',
//         component: GenerateSmartApplicationComponent
//       },
//       {
//         path: 'create-job-opening',
//         component: GenerateJob
//       },
//       {
//         path: 'preview-job',
//         component: PreviewJobOpeningComponent
//       }
//     ]
//   },
//   // Standalone routes for direct access (with auth guard)
//   {
//     path: 'create-smart-application',
//     component: CreateSmartApplicationComponent,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'generate-smart-application',
//     component: GenerateSmartApplicationComponent,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'generate-job',
//     component: GenerateJob,
//     canActivate: [authGuard]
//   },
//   {
//     path: 'preview-job',
//     component: PreviewJobOpeningComponent,
//     canActivate: [authGuard]
//   }
// ];

import { Routes } from '@angular/router';
import { SignInComponent } from './component/sign-in/sign-in';
import { SignUpComponent } from './component/sign-up/sign-up';
import { RequestComponent } from './request/request.component';
import { CreateSmartApplicationComponent } from './create-smart-application/create-smart-application';
import { authGuard } from './auth-guard';
import { GenerateSmartApplicationComponent } from './components/generate-smart-application/generate-smart-application';
import { GenerateJob } from './generate-job/generate-job';
import { PreviewJobOpeningComponent } from './preview-job-opening/preview-job-opening';

export const routes: Routes = [
  {
    path: 'signup',
    component: SignUpComponent
  },
  {
    path: 'signin',
    component: SignInComponent
  },
  {
    path: '',
    redirectTo: 'signup',
    pathMatch: 'full'
  },
  {
    path: 'req',
    component: RequestComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'smart-applications',
        component: CreateSmartApplicationComponent
      },
      {
        path: 'create-smart-application',
        component: CreateSmartApplicationComponent
      },
      {
        path: 'generate-smart-application',
        component: GenerateSmartApplicationComponent
      },
      {
        path: 'create-job-opening',
        component: GenerateJob
      },
      {
        path: 'preview-job',
        component: PreviewJobOpeningComponent
      }
    ]
  },
  // Standalone routes for direct access (with auth guard)
  {
    path: 'create-smart-application',
    component: CreateSmartApplicationComponent,
    canActivate: [authGuard]
  },
  {
    path: 'generate-smart-application',
    component: GenerateSmartApplicationComponent,
    canActivate: [authGuard]
  },
  {
    path: 'generate-job',
    component: GenerateJob,
    canActivate: [authGuard]
  },
  {
    path: 'preview-job',
    component: PreviewJobOpeningComponent,
    canActivate: [authGuard]
  }
];