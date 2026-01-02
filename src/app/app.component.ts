import { Component } from '@angular/core'; 
import { DatabaseService } from 'src/app/services/database.service'; 
@Component({ 
  selector: 'app-root', 
  templateUrl: 'app.component.html', 
  styleUrls: ['app.component.scss'], 
  standalone:false, 
}) 
export class AppComponent { 
  constructor(private databaseService: DatabaseService) { 
    this.initializeApp(); 
  } 
  async initializeApp() { 
    try { 
      await this.databaseService.initializeDatabase(); 
    } catch (e) { 
      console.error('Erreur lors de l\'initialisation de la base de données', 
e); 
    } 
  } 
} 