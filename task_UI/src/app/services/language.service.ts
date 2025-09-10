import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Language } from 'src/interfaces';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor(
    private api: ApiService
  ) { }
  
	async add_language(lang: Language) {
	  let data = await this.api.post('/Language/add', lang);
	  return data;
	}

	async all_language() {
	  let data = await this.api.post('/Language/getall', {});
	  return data;
	}

}
