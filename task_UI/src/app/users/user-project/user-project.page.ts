import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackButtonComponent } from '../../components/back-button/back-button.component';
import { project } from 'src/interfaces';
import { UtilsService } from 'src/app/services/utils.service';
import { ProjectService } from 'src/app/services/project.service';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-user-project',
  templateUrl: './user-project.page.html',
  styleUrls: ['./user-project.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, IonicModule],
})
export class UserProjectPage implements OnInit {
  self_project: project[] = [];
  p: project = {
    title: '',
    name: '',
  };

  constructor(
    private ut: UtilsService,
    private ps: ProjectService,
    private uts: UtilsService
  ) {}

  ngOnInit() {
    this.load_project();
    // this.Allproject();
    this.Allproject();
  }

  isModalOpen = false;

  openModal() {
    this.isModalOpen = true;
  }

  async load_project() {
    this.self_project = await this.ps.get_self();
  }

  async add() {
    if (!this.p.title || !this.p.name) {
      await this.ut.alert('please fill all data!');
    } else {
      await this.ut.show_loader('adding...');
      await this.ps.add_project(this.p);
      await this.ut.hide_loader();
      await this.ut.alert('added successfully!');
    }
  }

  //  async Allproject() {
  //   this.self_project = await this.ps.getall();
  // }

  async Allproject() {
    await this.uts.show_loader('Loading users...');
    try {
      const res = await this.ps.getall();
      console.log('API response:', res);

      if (res && res.ok && Array.isArray(res.data)) {
        this.self_project = res.data;
      } else if (Array.isArray(res)) {
        this.self_project = res;
      } else {
        this.uts.toast(res.msg || 'Failed to load users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      this.uts.toast('Server error. Please try again.');
    } finally {
      await this.uts.hide_loader();
    }
  }
}
