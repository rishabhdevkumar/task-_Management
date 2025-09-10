import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ApiService } from 'src/app/services/api.service';
import { UtilsService } from 'src/app/services/utils.service';
import { admin } from 'src/interfaces';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss'],
  imports: [CommonModule, IonicModule, RouterModule],
  standalone: true,
})
export class SettingComponent implements OnInit {
  constructor(private api: ApiService) {}

  Admin: admin = {};

  ngOnInit() {
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      this.Admin = JSON.parse(storedAdmin);
      console.log('Loaded Admin:', this.Admin);
    }
  }

  async logout() {
    this.api.admin_logout();
  }
}
