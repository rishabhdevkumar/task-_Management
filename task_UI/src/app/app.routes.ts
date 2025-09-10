import { Routes } from '@angular/router';
import { MenuComponent } from './components/menu/menu.component';
import { UserMenuComponent } from './components/user-menu/user-menu.component';
import { isLoggedInGuard } from './guards/is-logged-in.guard';
import { isLoggedOutGuard } from './guards/is-logged-out.guard';
import { AdminLoggedInGuard } from './guards/admin-logged-in.guard';
import { AdminLoggedOutGuard } from './guards/admin-logged-out.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'signup',
    loadComponent: () => import('./signup/signup.page').then((m) => m.SignupPage),
  },
  {
    path: 'user-login',
    loadComponent: () => import('./users/user-login/user-login.page').then((m) => m.UserLoginPage),
    canActivate: [isLoggedOutGuard],
  },

  // Admin auth
  {
    path: 'admin-login',
    loadComponent: () => import('./admin/admin-login/admin-login.page').then((m) => m.AdminLoginPage),
    canActivate: [AdminLoggedOutGuard],
  },

  // Admin section (with sidebar)
  {
    path: '',
    component: MenuComponent,
    children: [
      {
        path: 'admin-dashboard',
        loadComponent: () => import('./admin/admin-dashboard/admin-dashboard.page').then((m) => m.AdminDashboardPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'profile',
        loadComponent: () => import('./admin/profile/profile.page').then((m) => m.ProfilePage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'task-all',
        loadComponent: () => import('./admin/task-all/task-all.page').then((m) => m.TaskAllPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'add-user',
        loadComponent: () => import('./admin/add-user/add-user.page').then((m) => m.AddUserPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'user-all',
        loadComponent: () => import('./admin/user-all/user-all.page').then((m) => m.UserAllPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'user-task/:id',
        loadComponent: () => import('./admin/user-task/user-task.page').then((m) => m.UserTaskPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'message',
        loadComponent: () => import('./admin/message/message.page').then((m) => m.MessagePage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'all-project',
        loadComponent: () => import('./admin/all-project/all-project.page').then((m) => m.AllProjectPage),
        // canActivate: [AdminLoggedInGuard],
      },
      {
        path: 'language',
        loadComponent: () => import('./admin/language/language.page').then((m) => m.LanguagePage),
        // canActivate: [AdminLoggedInGuard],
      },
    ],
  },
  {
    path: '',
    component: UserMenuComponent,
    children: [
      {
        path: 'user-dashboard',
        loadComponent: () => import('./users/user-dashboard/user-dashboard.page').then((m) => m.UserDashboardPage),
        canActivate: [isLoggedInGuard],
      },
      {
        path: 'task',
        loadComponent: () => import('./users/task/task.page').then((m) => m.TaskPage),
        canActivate: [isLoggedInGuard],
      },
      {
        path: 'mytask',
        loadComponent: () => import('./users/mytask/mytask.page').then((m) => m.MytaskPage),
        canActivate: [isLoggedInGuard],
      },
      {
        path: 'calendar',
        loadComponent: () => import('./users/calendar/calendar.page').then((m) => m.CalendarPage),
        canActivate: [isLoggedInGuard],
      },
      {
        path: 'myprofile',
        loadComponent: () => import('./users/myprofile/myprofile.page').then((m) => m.MyprofilePage),
        canActivate: [isLoggedInGuard],
      },
      {
        path: 'user-project',
        loadComponent: () => import('./users/user-project/user-project.page').then((m) => m.UserProjectPage),
        canActivate: [isLoggedInGuard],
      },
    ],
  },
];
