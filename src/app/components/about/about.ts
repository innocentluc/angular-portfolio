import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  activeTab: string = 'skills';

  setActiveTab(tabName: string): void {
    this.activeTab = tabName;
  }
}
