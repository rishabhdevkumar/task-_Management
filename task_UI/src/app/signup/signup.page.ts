import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UserService } from '../services/user.service';
import { UtilsService } from '../services/utils.service';
import { user } from 'src/interfaces';
import { ApiService } from 'src/app/services/api.service';
import { BackButtonComponent } from '../components/back-button/back-button.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    BackButtonComponent,
    RouterModule,
  ],
})
export class SignupPage implements OnInit {
  validationErrors: { [key: string]: string } = {};

  isSubmitted = false;
  user: user = {};
  u: user = {
    name: '',
    email: '',
    password: '',
  };

  constructor(
    private api: ApiService,
    private us: UserService,
    private uts: UtilsService
  ) {}

  ngOnInit() {}

  async logout() {
    await this.api.logout();
  }

  conf_password: string = '';

  validateInputs(fieldName?: string): boolean {
    if (fieldName) {
      delete this.validationErrors[fieldName];
    } else {
      this.validationErrors = {};
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const user = this.u;

    const check = (field: string) => {
      switch (field) {
        case 'name':
          if (!user.name || user.name.trim().length < 3) {
            this.validationErrors['name'] = 'Please enter a valid name';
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
          break;
      }
    };
    if (fieldName) {
      check(fieldName);
    } else {
      check('name');
      check('email');
      check('password');
      check('conf_password');
    }
    return Object.keys(this.validationErrors).length === 0;
  }
  async signup() {
    if (!this.u.name || !this.u.email || !this.u.password) {
      await this.uts.alert('All fields are required!');
      return;
    }
    await this.uts.show_loader('Adding...');
    try {
      const response = await this.us.add(this.u);
      console.log('User added response:', response);
      await this.uts.hide_loader();
      if (response.ok) {
        await this.uts.alert('Added successfully!');
      } else {
        await this.uts.alert(response.msg || 'Failed to add user');
      }
    } catch (error) {
      console.error('Add user error:', error);
      await this.uts.hide_loader();
      await this.uts.alert(
        'Server Error',
        'Failed to add user. Please try again.'
      );
    }
  }

  otpSent: boolean = false;
  otp: string = '';

  sendOtp() {
    this.otpSent = true;
  }

  cancelOtp() {
    this.otpSent = false;
    this.otp = '';
  }
}
