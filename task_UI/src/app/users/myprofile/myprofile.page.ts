import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { user } from 'src/interfaces';
import { BackButtonComponent } from '../../components/back-button/back-button.component';
import { UtilsService } from 'src/app/services/utils.service';
import { UserService } from 'src/app/services/user.service';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-myprofile',
  templateUrl: './myprofile.page.html',
  styleUrls: ['./myprofile.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule],
})
export class MyprofilePage implements OnInit {
  constructor(private uts: UtilsService, private us: UserService) {}

  // profile: string = '';

  async ngOnInit() {
    this.load();
  }

  self: user = {}
  profile: string = ""
  async load(){
    this.self = await this.us.get_self()
    this.profile = await this.us.get_profile_self()
  }

  // ----- name change fn ------------
  new_name: string = '';
  is_name_edit: boolean = false;
  name_edit() {
    this.new_name = this.self.name || '';
    this.is_name_edit = true;
  }
  async edit_name() {
    if (!this.new_name) {
      await this.uts.alert('Please Enter New Name');
    } else {
      await this.uts.show_loader('updating new name..');
      await this.us.update_name_self(this.new_name);
      await this.load();
      await this.uts.hide_loader();
      await this.uts.alert('Name Update Successfully');
      this.is_name_edit = false;
    }
  }

  // -------- email change fn ------------
  new_email: string = '';
  is_email_change: boolean = false;
  email_edit() {
    this.new_email = this.self.email || '';
    this.is_email_change = true;
  }
  async change_email() {
    if (!this.new_email) {
      await this.uts.alert('Invalid Email');
    } else {
      await this.uts.show_loader('updating Email..');
      await this.us.update_email_self(this.new_email);
      await this.load();
      await this.uts.hide_loader();
      this.is_email_change = false;
      await this.uts.alert('Email Updated Successfully');
    }
  }
  // -------- password change fn ------------
  new_password: string = '';
  conf_password: string = '';
  is_password_edit: boolean = false;
  edit_password() {
    this.new_password = this.conf_password || '';
    this.is_password_edit = true;
  }
  async change_password() {
    if (!this.new_password) {
      await this.uts.alert('Enter new password');
    } else if (this.new_password.length < 8 || this.new_password.length > 8) {
      await this.uts.alert('Password at least 8 characters');
    } else if (!this.conf_password) {
      await this.uts.alert('Enter Confirm Password');
    } else if (this.conf_password != this.new_password) {
      await this.uts.alert("Password Don't Match");
    } else {
      await this.uts.show_loader('update password...');
      await this.us.update_password_self(this.new_password);
      await this.load();
      await this.uts.hide_loader();
      this.is_password_edit = false;
      await this.uts.alert('password updated successfully');
    }
  }

  async change_profile() {
    let image = await this.uts.select_photo();
    console.log('Selected image:', image); 
    await this.uts.show_loader('updating...');
    await this.us.update_profile_self(image.blob);
    await this.uts.hide_loader();
    await this.uts.alert("profile updated...")
    
    // if (!image || !image.blob) {
    //   await this.uts.alert('Please select a profile image');
    //   return;
    // }

 
    // await this.us.update_profile_self(image.blob);
    
    // await this.uts.alert('Profile updated successfully');
  }
}
