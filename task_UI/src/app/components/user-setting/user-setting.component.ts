import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from 'src/app/services/api.service';
import { user } from 'src/interfaces';

@Component({
  selector: 'app-user-setting',
  templateUrl: './user-setting.component.html',
  styleUrls: ['./user-setting.component.scss'],
  imports: [CommonModule, IonicModule,RouterModule],
  standalone: true
})
export class UserSettingComponent  implements OnInit {

  constructor(
    private api: ApiService
  ) { }

  user: user = {};

  ngOnInit() {
    const storeduser = localStorage.getItem('user');
    if (storeduser) {
      this.user = JSON.parse(storeduser);
      console.log('Loaded user:', this.user);
    }
  }

  async logout(){
    await this.api.logout();
  }

}
