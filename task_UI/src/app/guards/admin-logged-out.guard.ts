import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const AdminLoggedOutGuard: CanActivateFn = () => {
  const adminToken = localStorage.getItem('adminToken'); // admin token
  const router = inject(Router);

  if (adminToken) {
    console.log('Admin is already logged in. Redirecting to /admin-dashboard');
    return router.parseUrl('/admin-dashboard');
  }

  return true;
};
