import { Routes } from '@angular/router';

import { SignInComponent } from './component/sign-in/sign-in';
import { SignUpComponent } from './component/sign-up/sign-up';
import { RequestComponent } from './components/request/request';
import { CreateSmartApplicationComponent } from './components/create-smart-application/create-smart-application';
import { GenerateSmartApplicationComponent } from './components/generate-smart-application/generate-smart-application';
import { GenerateJobComponent } from './components/generatejob/generatejob';
import { PreviewJobOpeningComponent } from './components/preview-job/preview-job';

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
    path: 'generate-job',
    component: GenerateJobComponent
  },
  {
    path: '',
    redirectTo: 'signin',
    pathMatch: 'full'
  },
  {
    path: 'req',
    component: RequestComponent,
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
        component: GenerateJobComponent
      },
      {
        path: 'preview-job',
        component: PreviewJobOpeningComponent
      }
    ]
  },
  // Standalone routes for direct access
  {
    path: 'create-smart-application',
    component: CreateSmartApplicationComponent
  },
  {
    path: 'generate-smart-application',
    component: GenerateSmartApplicationComponent
  },
 
  {
    path: 'preview-job',
    component: PreviewJobOpeningComponent
  }
];