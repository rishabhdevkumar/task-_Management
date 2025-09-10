import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { user } from 'src/interfaces';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private api: ApiService) {}

  // /  --------------- add service -------------

  async add(u: user) {
    try {
      let data = await this.api.post('/user/add', u);
      return data;
    } catch (err) {
      console.error('API call failed:', err);
      throw err;
    }
  }


//  async get_profile_self(): Promise<Blob> {
//   return await this.api.get_blob('/user/get_profile_self', {});
// }


  // ------------- getall service -------------
  async getall() {
    let data = await this.api.post('/user/getall');
    return data;
  }
  // --------------- authenticate service-------------
  async authenticate(email: string, password: string) {
    let body = {
      email: email,
      password: password,
    };
    let data = await this.api.post('/user/authenticate', body);
    return data;
  }
  // ------------------ update service----------------
  async user_update(u: user) {
    let data = await this.api.post('/user/update', u);
    return data;
  }
  // ------------- search service-------------------
  async search(u: user) {
    let data = await this.api.post('/user/search', u);
    return data;
  }
  // ---------------- user remove service ----------
  async remove(uid: number) {
    return await this.api.post(`/user/remove_user/${uid}`, {});
  }
  // ------------------ task width user service----------------
  async get_all_tasks_with_user(userId: any) {
    return await this.api.post('/user/tasks-by-id', { id: userId });
  }
  // ---------------- user get self--------
  async get_self() {
    let data = await this.api.post('/user/get_self', {});
    return data[0];
  }
  // ---------------- upadte name self ----------
  async update_name_self(name: string) {
    let data = await this.api.post('/user/update_name_self', { name });
    return data[0];
  }
  // ---------------- upadte email self ----------
  async update_email_self(email: string) {
    let data = await this.api.post('/user/update_email_self', { email });
    return data[0];
  }
  // ---------------- upadte password self ----------
  async update_password_self(password: string) {
    let data = await this.api.post('/user/update_password_self', { password });
    return data[0];
  }
  // ---------------- upadte phone self ----------
  async update_phone_self(phone: string) {
    let data = await this.api.post('/user/update_phone_self', { phone });
    return data[0];
  }
  // ---------------- upadte address self ----------
  async update_address_self(address: string) {
    let data = await this.api.post('/user/update_address_self', { address });
    return data[0];
  }
  // ---------------- update profile self ----------
  async update_profile_self(image: Blob) {
  let fd = new FormData();
  fd.append("profile", image); 
  console.log(fd,image);
  // ✅ backend expects "profile"

  // Use post_form (not post)
  let data = await this.api.post_form("/user/update_profile_self", fd);
  return data;
}

// ---------------- get profile self ----------
   async get_profile_self(){
    let data = await this.api.post("/user/get_profile_self", {}, "Blob")
    console.log(data)
    return URL.createObjectURL(data);
  }

  // ---------------- count total user ----------
  async get_user_count() {
    const data = await this.api.post('/user/count', {});
    return data;
  }
}
