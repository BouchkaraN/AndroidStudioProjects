// src/app/pages/home/home.page.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage {
  menuItems = [
    {
      title: 'Liste des Étudiants',
      icon: 'people',
      route: '/list',
      color: 'primary',
      description: 'Consulter tous les étudiants'
    },
    {
      title: 'Ajouter un Étudiant',
      icon: 'person-add',
      route: '/add',
      color: 'success',
      description: 'Enregistrer un nouvel étudiant'
    }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigateByUrl(route);
  }
}