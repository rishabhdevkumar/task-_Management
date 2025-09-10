import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from 'src/app/services/language.service';
import { UtilsService } from 'src/app/services/utils.service';
import { Language } from 'src/interfaces';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-language',
  templateUrl: './language.page.html',
  styleUrls: ['./language.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class LanguagePage implements OnInit {
   LANGUAGE: Language[] = [];
   language: Language = {};
   l: Language = {
    code: '',
    name: '',
    native: ''
   };

  constructor(
    private langs: LanguageService,
    private uts: UtilsService
  ) { }

  ngOnInit() {
    this.AllLanguages();
  }
  
  async AllLanguages() {
  await this.uts.show_loader('Loading language...');
  try {
    const res = await this.langs.all_language();
    console.log('API response:', res);
    if (res && res.ok && Array.isArray(res.data)) {
      this.LANGUAGE = res.data;
    } else if (Array.isArray(res)) {
      this.LANGUAGE = res;
    } else {
      this.uts.toast(res.msg || 'Failed to load language');
    }
  } catch (err) {
    console.error('Error fetching language:', err);
    this.uts.toast('Server error. Please try again.');
  } finally {
    await this.uts.hide_loader();
  }
}

is_langauge_add: boolean = false;
language_open(){
  this.is_langauge_add = true;
}
language_close(){
  this.is_langauge_add = false;
}

async lang_add(){
  if(!this.l.code || !this.l.name || !this.l.native){
    await this.uts.alert("Language all data are Mandatory")
  }else{
    await this.uts.show_loader("languaage adding...")
    await this.langs.add_language(this.l);
    await this.uts.hide_loader();
    await this.uts.alert("Language added successfully");
    window.location.reload();
  }
}

}
