import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css'
})
export class ContactFormComponent {
  name = '';
  email = '';
  message = '';

  get mailtoLink(): string {
    const subject = encodeURIComponent(`Contact portfolio - ${this.name || 'Sans nom'}`);
    const body = encodeURIComponent(
      `Nom: ${this.name}\nEmail: ${this.email}\n\nMessage:\n${this.message}`
    );
    return `mailto:contactlouis@gmail.com?subject=${subject}&body=${body}`;
  }
}
