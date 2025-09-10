import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TaskService } from 'src/app/services/task.service';
import { UtilsService } from 'src/app/services/utils.service';
import { task, task_catagory, user } from 'src/interfaces';
import { TaskCatagoryService } from 'src/app/services/task-catagory.service';
import { BackButtonComponent } from "../../components/back-button/back-button.component";

@Component({
  selector: 'app-task',
  templateUrl: './task.page.html',
  styleUrls: ['./task.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, BackButtonComponent]
})
export class TaskPage implements OnInit {

  task_catagory: task_catagory[] = [];
  tcat: task_catagory = {
    name: '',
    short_name: ''
  }
  Task: task[] = [];
    T: task = {
    name: '',
    description: '',
    start_date: '',
    end_date: '',
    task_catagory: ''
  };

  constructor(
    private ts: TaskService,
    private tcs: TaskCatagoryService,
    private uts: UtilsService
  ) { }

  User: user = {};
  ngOnInit() {
    this.AllTaskCatagories();
     this.User = JSON.parse(localStorage.getItem('user') || "{}")
    console.log(this.User)
  }
  
  is_open_modal: boolean = false;
  close_modal(){
    this.is_open_modal = false;
  }
  open_modal(){
    this.is_open_modal = true;
  }


 async task_add() {
  console.log('Task add:', this.T);

  if (
    !this.T.name || 
    !this.T.description || 
    !this.T.start_date || 
    !this.T.end_date || 
    !this.T.task_catagory
  ) {
    await this.uts.alert('All Data are Mandatory!');
    return; 
  }
  (this.T as any).user_id = this.User.id;

  await this.uts.show_loader('Adding...');
  try {
    const response = await this.ts.add_task(this.T);
    console.log('task add:', response);
    await this.uts.hide_loader();
    await this.uts.alert('Task Created Successfully!');
  } catch (error) {
    await this.uts.hide_loader();
    await this.uts.alert('Error', 'Failed to add task.');
  }
}
// ---------------------- task catagory all fn --------------
async AllTaskCatagories() {
  // await this.uts.show_loader('task catagory..');
  try {
    const res = await this.tcs.getall();
    console.log('API response:', res);
    if (res && res.ok && Array.isArray(res.data)) {
      this.task_catagory = res.data;
    } else if (Array.isArray(res)) {
      this.task_catagory = res;
    } else {
      this.uts.toast(res.msg || 'Failed to load tasks');
    }
  } finally {
    await this.uts.hide_loader();
  }
}
// -------------- add task catagory method -----------
async add_task_catagory(){
  if(!this.tcat.name && !this.tcat.short_name){
    await this.uts.alert("Please Fill Name and Short Name!")
  }else{
    await this.uts.show_loader("adding...");
    const add = await this.tcs.add(this.tcat);
    await this.uts.hide_loader();
    await this.uts.alert("Catagory Added successfully!")
  }
}

}
