import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  constructor(private api: ApiService) {}

  async getall() {
    return await this.api.post('/message/getall');
  }

  async remove(mid: number) {
    return await this.api.post(`/message/remove_message/${mid}`, {});
  }

  async sendMessage(msg: { name: string; email: string; description: string }) {
    try {
      const response = await this.api.post('/message/send', msg);
      return response;
    } catch (err) {
      console.error('Error sending message:', err);
      throw err;
    }
  }

  // ✅ Add this method to check if email exists
  async checkEmail(email: string): Promise<{ exists: boolean }> {
    try {
      const response = await this.api.post('/message/check-email', { email });
      return response;
    } catch (err) {
      console.error('Error checking email:', err);
      return { exists: false };
    }
  }
}
