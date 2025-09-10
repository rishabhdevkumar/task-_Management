import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { task } from 'src/interfaces';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor(private api: ApiService) {}

  // -------------task getall service -------------
  async task_all() {
    let data = await this.api.post('/task/getall');
    return data;
  }
  // -------------task add service -------------
  async add_task(t: task) {
    let data = await this.api.post('/task/add', t);
    return data;
  }
  // ---------------- count total task ----------
  async get_task_count() {
    const data = await this.api.post('/task/count', {});
    return data;
  }
  // ------------------ task update service----------------
  async update(t: task) {
    let data = await this.api.post('/task/update', t);
    return data;
  }
  // ---------------- task remove service ----------
  async remove(tid: number) {
    return await this.api.post(`/task/remove/${tid}`, {});
  }
}
