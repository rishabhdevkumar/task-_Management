import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonicModule} from '@ionic/angular';
import { LanguageService } from 'src/app/services/language.service';
import {ModalController} from '@ionic/angular/standalone';
import { Language } from 'src/interfaces';

@Component({
  selector: 'app-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss'],
  imports : [IonicModule, CommonModule],
  standalone : true
})
export class LanguageSelectorComponent  implements OnInit {

  constructor(
    private langs: LanguageService,
    private mc: ModalController
  ) { }

  ngOnInit() {
    
  }


}
