import { Injectable } from '@angular/core';
import { ToastController, AlertController, LoadingController, ModalController } from '@ionic/angular/standalone';
import { PhotoSelectorComponent } from '../components/photo-selector/photo-selector.component';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {
  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private mc: ModalController 
  ) {}

  async toast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      color: 'dark'
    });
    toast.present();
  }

  async alert(header: string, message: string = '', button: string = 'OK') {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [button]
    });
    await alert.present();
  }

  async show_loader(message: string = 'Please wait...') {
    const loader = await this.loadingController.create({
      message,
      spinner: 'crescent'
    });
    await loader.present();
  }

  async hide_loader() {
    await this.loadingController.dismiss();
  }

  async select_photo(aspect: number = 5/5){
     let s = await this.mc.create({
      component: PhotoSelectorComponent,
      componentProps : {
        aspect : aspect
      }
    })
    await s.present()
    let {data} = await s.onDidDismiss()
    return data;
  }


}
