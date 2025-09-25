import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Check if user data exists in localStorage
  const userData = localStorage.getItem('formData'); 

  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if(isLoggedIn)
    return true;
  else {
    // ❌ not logged in → redirect to login/registration
    router.navigate(['/register']);
    return false;
  }
};
