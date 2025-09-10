import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import {IonButton, IonIcon, NavController, IonRouterOutlet} from '@ionic/angular/standalone';

@Component({
  selector: 'app-back-button',
  templateUrl: './back-button.component.html',
  styleUrls: ['./back-button.component.scss'],
  standalone: true,
  imports: [IonButton, IonIcon]
})
export class BackButtonComponent implements OnInit {
  @Input() default: string = '/modules';
  constructor(
    private nc: NavController,
    private rt: Router,
    private routerOutlet: IonRouterOutlet
  ) {}

  ngOnInit() {}
 back() {
    // Check if there's a navigable stack within the app using IonRouterOutlet
    if (this.routerOutlet && this.routerOutlet.canGoBack()) {
      this.nc.back();
    } 
    // Alternatively, check if the referrer is part of the application
    else if (document.referrer && document.referrer.includes(window.location.origin)) {
      this.nc.back();
    } else {
      // Navigate to the default route
      this.rt.navigateByUrl(this.default, { replaceUrl: true });
    }
  }

}
