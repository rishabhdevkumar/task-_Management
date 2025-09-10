import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { ApiService } from 'src/app/services/api.service';
import { user } from 'src/interfaces';
import { IonicModule } from "@ionic/angular";
import { UserMenuComponent } from "src/app/components/user-menu/user-menu.component";

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.page.html',
  styleUrls: ['./user-dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class UserDashboardPage implements OnInit {

  constructor(
    private api: ApiService
  ) { }

  user: user = {};

  ngOnInit() {
    const storeduser = localStorage.getItem('user');
    if (storeduser) {
      this.user = JSON.parse(storeduser);
      console.log('Loaded Admin:', this.user);
    }
  }
  logout(){
  this.api.logout();
  }

}
