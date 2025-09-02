import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router); 

  console.log('auth guard');
  
  const isLoggedIn = localStorage.getItem('tokenKey');

  if (isLoggedIn == null) {
    router.navigateByUrl('/');
    return false;
  }
  
  return true;
};
