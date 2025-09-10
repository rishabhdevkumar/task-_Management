import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-all-project',
  templateUrl: './all-project.page.html',
  styleUrls: ['./all-project.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule]
})
export class AllProjectPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
