import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { user } from 'src/interfaces';
import { UtilsService } from 'src/app/services/utils.service';
import { UserService } from 'src/app/services/user.service';
import { BackButtonComponent } from '../../components/back-button/back-button.component';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.page.html',
  styleUrls: ['./add-user.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, BackButtonComponent],
})
export class AddUserPage implements OnInit {
  user: user = {};
  u: user = {
    name: '',
    email: '',
    password: '',
  };

  constructor(
    private us: UserService,
    private uts: UtilsService
  ) {}

  ngOnInit() {}

  conf_password: string = '';
  validationErrors: any = {};

  validateInputs(fieldName?: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const user = this.u;

    if (fieldName) {
      delete this.validationErrors[fieldName];
    } else {
      this.validationErrors = {};
    }

    const check = (field: string) => {
      switch (field) {
        case 'name':
          if (!user.name || user.name.trim().length < 3) {
            this.validationErrors['name'] =
              'Please enter a valid name (min 3 chars)';
          }
          break;

        case 'email':
          if (!user.email || !emailRegex.test(user.email)) {
            this.validationErrors['email'] = 'Please enter a valid email';
          }
          break;
        case 'password':
          if (user.password.length < 8 || user.password.length > 8) {
            this.validationErrors['password'] =
              'Password must be at least 8 characters';
          }
          break;

        case 'conf_password':
          if (!this.conf_password || this.conf_password !== this.u.password) {
            this.validationErrors['conf_password'] = 'Passwords do not match';
          }         
      }
    };

    const fields = [
      'name',
      'email',
      'password',
      'conf_password',
    ];

    if (fieldName) {
      check(fieldName);
    } else {
      fields.forEach(check);
    }

    return Object.keys(this.validationErrors).length === 0;
  }

  async user_add() {
    console.log('user add:', this.u);
    if (
      !this.u.name ||
      !this.u.email ||
      !this.u.password 
    ) {
      await this.uts.alert('All Fields are Required');
      return;
    }
    await this.uts.show_loader('Adding...');
    try {
      const response = await this.us.add(this.u);
      console.log('admission add:', response);
      await this.uts.hide_loader();
      await this.uts.alert('User Added Successfully!');
    } catch (error) {
      await this.uts.hide_loader();
      await this.uts.alert('Error', 'Failed to add user. Please try again.');
    }
  }
}
