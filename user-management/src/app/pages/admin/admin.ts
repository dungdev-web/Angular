import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Admin Page</h1>
    <p>Only Admin can see this.</p>
  `
})
export class AdminComponent {}
