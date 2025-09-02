import { Routes } from '@angular/router';
import { SignIn } from './modules/auth/sign-in/sign-in';
import { Dashboard } from './modules/dashboard/dashboard';
import { SignUp } from './modules/auth/sign-up/sign-up';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
  
  { path: 'sign-in', component: SignIn },
  { path: 'sign-up', component: SignUp },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] }
];
