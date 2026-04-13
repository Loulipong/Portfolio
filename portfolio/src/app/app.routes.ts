import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
	},
	{
		path: 'profil',
		loadComponent: () => import('./pages/profile/profile.component').then((m) => m.ProfileComponent)
	},
	{
		path: 'cv',
		loadComponent: () => import('./pages/cv/cv.component').then((m) => m.CvComponent)
	},
	{
		path: 'contact',
		loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent)
	},
	{
		path: '**',
		redirectTo: ''
	}
];
