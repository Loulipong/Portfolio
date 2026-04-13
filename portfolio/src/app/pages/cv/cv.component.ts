import { Component } from '@angular/core';
import { CvPageComponent } from '../../components/cv-page/cv-page.component';

@Component({
  selector: 'app-cv-page-route',
  standalone: true,
  imports: [CvPageComponent],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css'
})
export class CvComponent {}
