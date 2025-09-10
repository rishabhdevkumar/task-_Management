import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UtilsService } from 'src/app/services/utils.service';
import { UserService } from 'src/app/services/user.service';
import { ActivatedRoute } from '@angular/router';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-user-task',
  templateUrl: './user-task.page.html',
  styleUrls: ['./user-task.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class UserTaskPage implements OnInit {
  userId!: string;
  tasksWithUsers: any[] = [];

  constructor(
    private uts: UtilsService,
    private us: UserService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.userId = this.route.snapshot.paramMap.get('id')!;
  this.loadUserTasks();
  }

  
async loadUserTasks() {
  await this.uts.show_loader('Loading...');
  try {
    const res = await this.us.get_all_tasks_with_user(this.userId);

    if (res.ok && Array.isArray(res.data)) {
      this.tasksWithUsers = res.data;
    } else {
      this.tasksWithUsers = [];
      this.uts.toast('No tasks found.');
    }
  } catch (err) {
    console.error(err);
    this.uts.toast('Error loading tasks');
  } finally {
    await this.uts.hide_loader();
  }
}


}
