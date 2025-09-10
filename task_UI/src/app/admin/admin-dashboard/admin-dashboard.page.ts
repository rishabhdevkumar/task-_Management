import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UserService } from 'src/app/services/user.service';
import { UtilsService } from 'src/app/services/utils.service';
import { BackButtonComponent } from '../../components/back-button/back-button.component';
import { TaskService } from 'src/app/services/task.service';
import { user } from 'src/interfaces';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, BackButtonComponent],
})
export class AdminDashboardPage implements OnInit {
  User: user[] = [];

  constructor(
    private api: ApiService,
    private us: UserService,
    private ts: TaskService,
    private uts: UtilsService
  ) {}

  ngOnInit() {
    this.user_count();
    this.task_count();
    this.getAllUsers();
  }

  async logout() {
    await this.api.admin_logout();
  }

  total_users: number = 0;
  total_tasks: number = 0;

  async user_count() {
    try {
      const response = await this.us.get_user_count();
      console.log('User count response:', response);
      if (response?.ok) {
        this.total_users = response.total_user;
      } else {
        this.uts.alert('Failed to fetch user count.');
      }
    } catch (error) {
      console.error('Error fetching user count:', error);
      this.uts.toast('Error fetching user count. Please try again.');
    }
  }

  async task_count() {
    try {
      const response = await this.ts.get_task_count();
      console.log('User count response:', response);

      if (response?.ok) {
        this.total_tasks = response.total_task;
      } else {
        this.uts.alert('Failed to fetch task count.');
      }
    } catch (error) {
      console.error('Error fetching task count:', error);
      this.uts.toast('Error fetching task count. Please try again.');
    }
  }

  async getAllUsers() {
    await this.uts.show_loader('Loading users...');
    try {
      const res = await this.us.getall();
      console.log('API response:', res);
      if (res && res.ok && Array.isArray(res.data)) {
        this.User = res.data;
      } else if (Array.isArray(res)) {
        this.User = res;
      } else {
        this.uts.toast(res.msg || 'Failed to load users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }
}
