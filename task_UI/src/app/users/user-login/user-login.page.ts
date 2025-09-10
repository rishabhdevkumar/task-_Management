import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UtilsService } from 'src/app/services/utils.service';
import { Router, RouterModule } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { BackButtonComponent } from '../../components/back-button/back-button.component';

@Component({
  selector: 'app-user-login',
  templateUrl: './user-login.page.html',
  styleUrls: ['./user-login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule, BackButtonComponent, ],
})
export class UserLoginPage implements OnInit {
  passwordVisible: boolean = false;

  constructor(
    private us: UserService,
    private uts: UtilsService,
    private rt: Router
  ) {}

  ngOnInit() {}

  PasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  email: string = '';
  password: string = '';

  async login() {
    if (!this.email || !this.password) {
      this.uts.alert('Please Enter Email and Password');
    } else {
      let data = await this.us.authenticate(this.email, this.password);
      if (!data.ok) {
        await this.uts.alert(data.msg);
      } else {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.data));
        this.rt.navigate(['/user-dashboard']);
      }
    }
  }
}
