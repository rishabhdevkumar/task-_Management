import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UtilsService } from 'src/app/services/utils.service';
import { TaskService } from 'src/app/services/task.service';
import { task } from 'src/interfaces';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { IonicModule } from "@ionic/angular";
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-mytask',
  templateUrl: './mytask.page.html',
  styleUrls: ['./mytask.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class MytaskPage implements OnInit {

  TASK: task[] = [];
   User: any = {};

  constructor(
    private uts: UtilsService,
    private ts: TaskService,
    private us: UserService
  ) { }

  ngOnInit() {
    this.getAllTasks();
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    this.User = JSON.parse(storedUser);
    console.log('Loaded User:', this.User);
  }
}
step: string = 'step1';

nextStep(next: string) {
  this.step = next;
}
steps = [
  { value: 'step1', title: 'All'},
  { value: 'step2', title: 'Completed'},
  { value: 'step3', title: 'Pending'}
];

async getAllTasks() {
  await this.uts.show_loader('Loading tasks...');
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user?.id;

    if (!userId) {
      this.uts.toast('User not logged in');
      return;
    }
    const res = await this.us.get_all_tasks_with_user(userId);
    console.log('API response:', res);

    if (res && res.ok && Array.isArray(res.data)) {
      this.TASK = res.data;
    } else if (Array.isArray(res)) {
      this.TASK = res;
    } else {
      this.uts.toast(res.msg || 'Failed to load tasks');
    }
  } catch (err) {
    console.error('Error fetching tasks:', err);
    this.uts.toast('Server error. Please try again.');
  } finally {
    await this.uts.hide_loader();
  }
}

}
