import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { task_catagory } from 'src/interfaces';

@Injectable({
  providedIn: 'root',
})
export class TaskCatagoryService {
  constructor(private api: ApiService) {}

  // /  --------------- add service -------------

  async add(cat: task_catagory) {
    try {
      let data = await this.api.post('/task_catagory/add',cat);
      return data;
    } catch (err) {
      console.error('API call failed:', err);
      throw err;
    }
  }

  // -------------task_catagory getall service -------------
  async getall() {
    let data = await this.api.post('/task_catagory/getall');
    return data;
  }

  // ------------------ update service----------------
  async catagory_update(cat: task_catagory) {
    let data = await this.api.post('/task_catagory/update', cat);
    return data;
  }

 
}
