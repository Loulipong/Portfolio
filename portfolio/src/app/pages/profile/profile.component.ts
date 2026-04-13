import { Component } from '@angular/core';
import { ProfilComponent } from '../../components/profil/profil.component';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [ProfilComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {}
