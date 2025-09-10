import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { project } from 'src/interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(
    private api: ApiService
  ) { }

  async add_project(p: project){
    let data = await this.api.post('/project/add', p)
    return data;
  }

  async getall(){
    let data = await this.api.post('/project/getall', {});
    return data;
  }

  async update(p: project){
    let data = await this.api.post("/project/update",{p});
    return data;
  }

  async remove(pid: number){
    let data = await this.api.post("/project/remove", {pid});
    return data;
  }

  async get_self() {
    let data = await this.api.post('/project/get_self', {});
    return data[0];
  }

}
