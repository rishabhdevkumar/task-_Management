import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonItem,
  IonIcon,
  IonLabel,
  IonButton,
  IonButtons,
} from '@ionic/angular/standalone';
import { admin } from 'src/interfaces';
import { UtilsService } from 'src/app/services/utils.service';
import { AdminService } from 'src/app/services/admin.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    IonButtons,
    IonButton,
    IonLabel,
    IonIcon,
    IonItem,
    IonCardContent,
    IonCardHeader,
    IonCard,
    IonCol,
    IonRow,
    IonGrid,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ProfilePage implements OnInit {
  constructor(private ut: UtilsService, private as: AdminService) {}

  admin_self: admin = {};

  ngOnInit() {
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      this.admin_self = JSON.parse(storedAdmin);
      console.log('Loaded Admin:', this.admin_self);
    }
  }

  // ---new name fn---
  new_name: string = '';
  is_name_edit: boolean = false;
  admin_newname_edit() {
    this.new_name = this.admin_self.name || '';
    this.is_name_edit = true;
  }
  async name_edit() {
    if (!this.new_name) {
      await this.ut.alert('Name is Mandatory');
    } else if (this.new_name.length < 5) {
      await this.ut.alert('Name at Least 5 character Small');
    } else {
      await this.ut.show_loader('updating name...');
      await this.as.update_name_self(this.new_name);
      await this.ut.hide_loader();
      this.is_name_edit = false;
      await this.ut.alert('Name is Updated');
      window.location.reload();
    }
  }

  // ---new email fn---
  new_email: string = '';
  is_email_edit: boolean = false;
  admin_newemail_edit() {
    this.new_email = this.admin_self.email || '';
    this.is_email_edit = true;
  }
  async email_edit() {
    if (!this.new_email) {
      await this.ut.alert('Email is Compulsory');
    } else {
      await this.ut.show_loader('updating email...');
      await this.as.update_email_self(this.new_email);
      await this.ut.hide_loader();
      this.is_email_edit = false;
      await this.ut.alert('Email is Updated');
      window.location.reload();
    }
  }
  // ---change password fn---
  new_password: string = '';
  conf_password: string = '';
  is_password_edit: boolean = false;
  password_edit() {
    this.new_password = this.conf_password;
    this.is_password_edit = true;
  }
  async change_password() {
    if (!this.new_password) {
      await this.ut.alert('Enter New Password');
    } else if (this.new_password.length < 8 || this.new_password.length > 8) {
      await this.ut.alert('Password must be 8 characters long');
    } else if (!this.conf_password) {
      await this.ut.alert('Enter Confirm Password');
    } else if (this.new_password !== this.conf_password) {
      await this.ut.alert('Password does not Match');
    }
  }
  // -------update phone fn ---------
  new_phone: string = '';
  is_phone_edit: boolean = false;
  admin_phone_edit() {
    this.new_phone = this.admin_self.phone || '';
    this.is_phone_edit = true;
  }
}
