import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SettingComponent } from "../setting/setting.component";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
   standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule, SettingComponent],
})
export class MenuComponent  implements OnInit {

  constructor() { }

ngOnInit() {
}

}
