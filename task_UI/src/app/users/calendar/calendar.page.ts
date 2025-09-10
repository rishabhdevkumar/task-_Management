import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class CalendarPage implements OnInit {
  currentTime: string = '';
  
  constructor() { }

  ngOnInit() {
    setInterval(() => this.updateTime(), 1000);
  }

    updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }

}
