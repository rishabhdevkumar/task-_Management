import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UtilsService } from 'src/app/services/utils.service';
import { task, task_catagory } from 'src/interfaces';
import { TaskService } from 'src/app/services/task.service';
import { AlertController } from '@ionic/angular';
import { TaskCatagoryService } from 'src/app/services/task-catagory.service';
import { BackButtonComponent } from '../../components/back-button/back-button.component';

@Component({
  selector: 'app-task-all',
  templateUrl: './task-all.page.html',
  styleUrls: ['./task-all.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, BackButtonComponent],
})
export class TaskAllPage implements OnInit {
  selectedTask: task = {};
  new_task: task = {};
  TASK: task[] = [];
  task_catagory: task_catagory[] = [];
  tc: task_catagory = {
    name: '',
    short_name: '',
  };

  constructor(
    private ts: TaskService,
    private tcs: TaskCatagoryService,
    private uts: UtilsService,
    private altc: AlertController
  ) {}

  ngOnInit() {
    this.AllTasks();
    this.AllTask_catagory();
  }

  is_add_catagory: boolean = false;

  open_add() {
    this.is_add_catagory = true;
  }
  close_add() {
    this.is_add_catagory = false;
  }

  async AllTasks() {
    await this.uts.show_loader('Loading tasks...');
    try {
      const res = await this.ts.task_all();
      console.log('API response:', res);

      if (res && res.ok && Array.isArray(res.data)) {
        this.TASK = res.data;
      } else if (Array.isArray(res)) {
        this.TASK = res;
      } else {
        this.uts.toast(res.msg || 'Failed to load tasks');
      }
    } catch (err) {
      console.error('Error fetching tasls:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }

  // ------------- add task catagory --------------
  async add_task_cat() {
    console.log('user add:', this.tc);
    if (!this.tc.name || !this.tc.short_name) {
      await this.uts.alert('Please Fill Name and Short Name');
      return;
    }
    await this.uts.show_loader('Adding...');
    try {
      const response = await this.tcs.add(this.tc);
      console.log('admission add:', response);
      await this.uts.hide_loader();
      await this.uts.alert('Catagory Added Successfully!');
    } catch (error) {
      await this.uts.hide_loader();
      await this.uts.alert('Error', 'Failed to add user. Please try again.');
    }
  }
// -------------- all task catagory fn -------------
  async AllTask_catagory() {
    try {
      const res = await this.tcs.getall();
      this.TASK = res?.data ?? (Array.isArray(res) ? res : []);
      if (!this.TASK.length) {
        this.uts.toast(res?.msg || 'Failed to load catagories');
      }
    } catch (err) {
      console.error('Task Load Error:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }

  is_open_task: boolean = false;

  open_update() {
    this.is_open_task = true;
  }
  close_update() {
    this.is_open_task = false;
  }
  async update_task() {
    if (!this.selectedTask) return;
    console.log('Sending task data:', this.selectedTask);
    try {
      const response = await this.ts.update(this.selectedTask);
      console.log('Update response:', response);
      if (response?.ok || response?.[0]?.[0]?.ok) {
        this.uts.alert('Task updated successfully!');
        this.AllTasks();
        this.is_open_task = false;
      } else {
        this.uts.alert('Failed to update task.');
      }
    } catch (error) {
      console.error('Error updating task:', error);
      this.uts.toast('Error updating task. Please try again.');
    }
  }
  async editTask(task: task) {
    this.selectedTask = { ...task };
    if (this.selectedTask.name) {
      this.selectedTask.name = this.selectedTask.name.split('T')[0];
    }
    this.is_open_task = true;
  }
// -------------- remove task method -------------
   async removetask(taskId: number) {
    const alert = await this.altc.create({
      header: 'Delete Confirmation',
      message: 'Are you sure you want to delete this task!',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'OK',
          handler: async () => {
            const loader = await this.uts.show_loader('Deleting task...');
            try {
              let res = await this.ts.remove(taskId);
              await this.uts.hide_loader();
              if (res.ok) {
                this.uts.alert(res.msg || 'Task deleted successfully');
                window.location.reload();
              } else {
                this.uts.alert('Failed to delete task.');
              }
            } catch (err) {
              console.error(err);
              this.uts.toast('Something went wrong.');
            }
          },
        },
      ],
    });
    await alert.present();
  }
}
