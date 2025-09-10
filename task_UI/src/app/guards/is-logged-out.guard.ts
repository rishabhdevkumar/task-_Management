import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const isLoggedOutGuard: CanActivateFn = () => {
  const token = localStorage.getItem('token'); // user token
  const router = inject(Router);

  if (token) {
    console.log('User is already logged in. Redirecting to /user-dashboard');
    return router.parseUrl('/user-dashboard');
  }

  return true;
};
