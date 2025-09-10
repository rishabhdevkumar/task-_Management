import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ApiService } from 'src/app/services/api.service';
import { UserSettingComponent } from "../user-setting/user-setting.component";

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, RouterModule, UserSettingComponent],
})
export class UserMenuComponent implements OnInit {

  constructor(
    private api: ApiService
  ) {}

  ngOnInit() {
  }

  async logout(){
    this.api.logout();
  }

}
