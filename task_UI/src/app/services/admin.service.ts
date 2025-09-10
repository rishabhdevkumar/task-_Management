import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { admin } from 'src/interfaces';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  constructor(private api: ApiService) {}

  // /  ---------------  admin add fn -------------
  async add(a: admin) {
    let data = await this.api.post('/admin/add', a);
    return data;
  }
  // --------------- admin authenticate -------------
  async authenticate(email: string, password: string) {
    let body = {
      email: email,
      password: password,
    };
    let data = await this.api.post('/admin/authenticate', body);
    return data;
  }
  // ---------------- upadte name self ----------
  async update_name_self(name: string) {
    let data = await this.api.post('/admin/update_name_self', { name });
    return data[0];
  }
  // ---------------- upadte email self ----------
  async update_email_self(email: string) {
    let data = await this.api.post('/admin/update_email_self', { email });
    return data[0];
  }
  // ---------------- upadte password self ----------
  async update_password_self(password: string) {
    let data = await this.api.post('/admin/update_password_self', { password });
    return data[0];
  }
  // ---------------- upadte phone self ----------
  async update_phone_self(phone: string) {
    let data = await this.api.post('/admin/update_phone_self', { phone });
    return data[0];
  }
}
