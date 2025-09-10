import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { MessageService } from 'src/app/services/message.service';
import { message } from 'src/interfaces';
import { UtilsService } from 'src/app/services/utils.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-message',
  templateUrl: './message.page.html',
  styleUrls: ['./message.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, BackButtonComponent],
})
export class MessagePage implements OnInit {
  msg: message[] = [];

  constructor(
    private uts: UtilsService,
    private ms: MessageService,
    private altc: AlertController
  ) {}

  ngOnInit() {
    this.Allmessage();
  }

  async Allmessage() {
    await this.uts.show_loader('message...');
    try {
      const res = await this.ms.getall();
      console.log('API response:', res);

      if (res && res.ok && Array.isArray(res.data)) {
        this.msg = res.data;
      } else if (Array.isArray(res)) {
        this.msg = res;
      } else {
        this.uts.toast(res.msg || 'Failed to load users');
      }
    } catch (err) {
      console.error('Error fetching msg:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }

  async removeMessage(messageId: number) {
    const alert = await this.altc.create({
      header: 'Delete Confirmation',
      message: 'Are you sure you want to delete this message!',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'OK',
          handler: async () => {
            const loader = await this.uts.show_loader('Deleting message...');
            try {
              let res = await this.ms.remove(messageId);
              await this.uts.hide_loader();
              if (res.ok) {
                this.uts.alert(res.msg || 'Message has deleted');
                window.location.reload();
              } else {
                this.uts.alert('Failed to delete message.');
              }
            } catch (err) {
              console.error(err);
              this.uts.toast('Something went wrong.');
            }
          },
        },
      ],
    });
    await alert.present();
  }
}
