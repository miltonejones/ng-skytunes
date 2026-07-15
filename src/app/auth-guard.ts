import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const loggedIn = localStorage.getItem('loggedIn');
  const router = inject(Router);
  if (loggedIn) {
    return true;
  }

  router.navigateByUrl('/login');

  return false;
};
