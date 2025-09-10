import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const isLoggedInGuard: CanActivateFn = () => {
  const token = localStorage.getItem('token'); // user token
  const router = inject(Router);

  console.log('isLoggedInGuard: Token exists:', !!token);

  if (!token) {
    console.log('Redirecting to /home (user not logged in)');
    return router.parseUrl('/home');
  }

  return true;
};
