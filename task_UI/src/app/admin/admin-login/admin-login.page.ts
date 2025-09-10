import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UtilsService } from 'src/app/services/utils.service';
import { AdminService } from 'src/app/services/admin.service';
import { Router, RouterModule } from '@angular/router';
import { BackButtonComponent } from '../../components/back-button/back-button.component';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.page.html',
  styleUrls: ['./admin-login.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule,
    BackButtonComponent,
  ],
})
export class AdminLoginPage implements OnInit {
  passwordVisible: boolean = false;
  constructor(
    private uts: UtilsService,
    private as: AdminService,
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
      let data = await this.as.authenticate(this.email, this.password);
      if (!data.ok) {
        await this.uts.alert(data.msg);
      } else {
        localStorage.setItem('token', data.token);
        localStorage.setItem('admin', JSON.stringify(data.data));
        this.rt.navigate(['/admin-dashboard']);
      }
    }
  }
}
