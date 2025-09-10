import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { UtilsService } from '../services/utils.service';
import { MessageService } from '../services/message.service';
import { message } from 'src/interfaces';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, RouterModule],
})
export class HomePage {
massage: any[] = [];

msg = {
  name: '',
  email: '',
  description: ''
};

emailExists: boolean = false;

constructor(
  private uts: UtilsService,
  private ms: MessageService
) {}

async send_message() {
  if (!this.msg.name || !this.msg.email || !this.msg.description) {
    await this.uts.alert('All fields are required!');
    return;
  }
  await this.uts.show_loader('Sending...');
  try {
    const response = await this.ms.sendMessage(this.msg);
    await this.uts.hide_loader();
    if (response.ok) {
      await this.uts.alert(response.msg); 
      this.msg = { name: '', email: '', description: '' };
    } else {
      await this.uts.alert('Error', response.msg); 
    }
  } catch (error) {
    await this.uts.hide_loader();
    await this.uts.alert('Error', 'Something went wrong. Please try again later.');
  }
}


}



