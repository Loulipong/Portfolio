import { Component } from '@angular/core';
import { AccueilComponent } from '../../components/accueil/accueil.component';
import { ProjectCarouselComponent } from '../../components/project-carousel/project-carousel.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [AccueilComponent, ProjectCarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}
