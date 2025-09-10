import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const AdminLoggedInGuard: CanActivateFn = () => {
  const adminToken = localStorage.getItem('adminToken'); // admin token
  const router = inject(Router);

  console.log('AdminLoggedInGuard: Admin token exists:', !!adminToken);

  if (!adminToken) {
    console.log('Redirecting to /admin-login (admin not logged in)');
    return router.parseUrl('/admin-login');
  }

  return true;
};
