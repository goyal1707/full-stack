import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'signup',
    loadComponent: () => import('./auth/signup/signup.page').then(m => m.SignupPage),
  },
  {
    path: 'forgot-password',
     loadComponent: () =>
      import('./auth/forgot-password/forgot-password.page') .then(m => m.ForgotPasswordPage),
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./auth/dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
