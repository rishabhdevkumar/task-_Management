import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UserService } from 'src/app/services/user.service';
import { UtilsService } from 'src/app/services/utils.service';
import { user } from 'src/interfaces';
import { RouterModule } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { BackButtonComponent } from '../../components/back-button/back-button.component';

@Component({
  selector: 'app-user-all',
  templateUrl: './user-all.page.html',
  styleUrls: ['./user-all.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule,
    BackButtonComponent,
  ],
})
export class UserAllPage implements OnInit {
  users: user[] = [];
  selectedUser: user = {};
  new_user: user = {};

  constructor(
    private us: UserService,
    private uts: UtilsService,
    private altc: AlertController
  ) {}

  ngOnInit() {
    this.getAllUsers();
  }
  // ----------------- user getall fn -----------------
  async getAllUsers() {
    await this.uts.show_loader('Loading users...');
    try {
      const res = await this.us.getall();
      console.log('API response:', res);

      if (res && res.ok && Array.isArray(res.data)) {
        this.users = res.data;
      } else if (Array.isArray(res)) {
        this.users = res;
      } else {
        this.uts.toast(res.msg || 'Failed to load users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }
  // ----------------- user update fn -----------------
  is_update_user: boolean = false;

  open_update() {
    this.is_update_user = true;
  }
  close_update() {
    this.is_update_user = false;
  }

  is_open: boolean = false;
  async is_modal_add_open() {
    (this.new_user.name = ''), (this.new_user.email = '');
    this.is_open = true;
  }

  async update_user() {
    if (!this.selectedUser) return;
    console.log('Sending user data:', this.selectedUser);

    try {
      const response = await this.us.user_update(this.selectedUser);
      console.log('Update response:', response);

      if (response?.ok || response?.[0]?.[0]?.ok) {
        this.uts.alert('User updated successfully!');
        this.getAllUsers();
        this.is_open = false;
      } else {
        this.uts.alert('Failed to update user.');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      this.uts.toast('Error updating user. Please try again.');
    }
  }

  async editUser(user: user) {
    this.selectedUser = { ...user };
    if (this.selectedUser.name) {
      this.selectedUser.name = this.selectedUser.name.split('T')[0];
    }
    this.is_update_user = true;
  }
  // ----------------- user search fn -----------------
  f: any = {
    name: '',
    email: '',
  };

  ac: any = {
    search_users: true,
  };

  t: any = {
    not_enough_permission: 'You do not have permission to search.',
  };

  async search() {
    if (!this.ac.search_users) {
      this.uts.toast(
        this.t.not_enough_permission ||
          "You don't have enough permission to perform this action."
      );
      return;
    }
    this.users = await this.us.search(this.f);
  }
  // ----------------- user remove fn -----------------
  async removeUser(userId: number) {
    const alert = await this.altc.create({
      header: 'Delete Confirmation',
      message: 'Are you sure you want to delete this user!',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'OK',
          handler: async () => {
            const loader = await this.uts.show_loader('Deleting user...');
            try {
              let res = await this.us.remove(userId);
              await this.uts.hide_loader();
              if (res.ok) {
                this.uts.alert(res.msg || 'User deleted successfully');
                window.location.reload();
              } else {
                this.uts.alert('Failed to delete user.');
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
