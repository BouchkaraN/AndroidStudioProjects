import { Component, OnInit } from '@angular/core'; 
import { Etudiant } from 'src/app/models/etudiant.model';
import { DatabaseService } from 'src/app/services/database.service'; 
import { Router } from '@angular/router'; 
import { AlertController, IonRefresher, ViewWillEnter } from '@ionic/angular'; 
@Component({ 
  selector: 'app-list', 
  templateUrl: './list.page.html', 
  styleUrls: ['./list.page.scss'], 
  standalone:false, 
}) 
export class ListPage implements ViewWillEnter { 
  etudiants: Etudiant[] = []; 
  constructor( 
    private dbService: DatabaseService, 
    private router: Router, 
    private alertController: AlertController 
  ) {} 
 
  ionViewWillEnter() { 
    this.loadEtudiants(); 
  } 
  async loadEtudiants() { 
    if (this.dbService.isDbReady()) { 
      this.etudiants = await this.dbService.getEtudiants(); 
    } 
  } 
  goToAddPage() { 
    this.router.navigateByUrl('/add'); 
  } 
  goToEditPage(id: number) { 
    this.router.navigate(['/edit', id]); 
  } 
  async deleteEtudiant(id: number) { 
    const alert = await this.alertController.create({ 
      header: 'Confirmation', 
      message: 'Êtes-vous sûr de vouloir supprimer cet étudiant ?', 
      buttons: [ 
        { 
          text: 'Annuler', 
          role: 'cancel', 
        }, 
        { 
          text: 'Supprimer', 
          handler: async () => { 
            await this.dbService.deleteEtudiant(id); 
            this.loadEtudiants(); // Recharger la liste 
          }, 
        }, 
        ], 
    }); 
 
    await alert.present(); 
  } 
  handleRefresh(event: any) { 
    this.loadEtudiants().then(() => { 
      event.target.complete(); 
    }); 
  } 
} 
