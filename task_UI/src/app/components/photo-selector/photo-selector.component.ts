import { Component, OnInit, Input } from '@angular/core';
import {ModalController} from '@ionic/angular/standalone'
import { IonicModule } from "@ionic/angular";
import { ImageCropperComponent, ImageCroppedEvent,} from 'ngx-image-cropper';

@Component({
  selector: 'app-photo-selector',
  templateUrl: './photo-selector.component.html',
  styleUrls: ['./photo-selector.component.scss'],
  standalone: true,
  imports: [IonicModule, ImageCropperComponent]
})
export class PhotoSelectorComponent  implements OnInit {
    @Input() aspect: number = 5/5

    imageChangedEvent: Event | null = null;
    croppedImage: any = {}

  ngOnInit() {

  }
    constructor(
      private mc: ModalController
    ) {
    }

    fileChangeEvent(event: Event): void {
        this.imageChangedEvent = event;
    }
    imageCropped(event: ImageCroppedEvent) {
       this.croppedImage = {
      objectUrl: event.objectUrl,
      base64: event.base64,
      blob: event.blob
    };
    }
    close(withData: boolean = false){
    this.mc.dismiss(withData ? this.croppedImage : {})
  }

}
