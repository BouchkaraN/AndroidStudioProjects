import { Component, OnInit } from '@angular/core'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { DatabaseService } from 'src/app/services/database.service'; 
import { Router } from '@angular/router'; 
import { ToastController } from '@ionic/angular'; 
@Component({ 
  selector: 'app-add', 
  templateUrl: './add.page.html', 
  styleUrls: ['./add.page.scss'], 
  standalone:false, 
}) 
export class AddPage implements OnInit { 
  etudiantForm!: FormGroup; 
  constructor( 
    private fb: FormBuilder, 
   private dbService: DatabaseService, 
    private router: Router, 
    private toastController: ToastController 
  ) {} 
  ngOnInit() { 
    this.etudiantForm = this.fb.group({ 
      nom: ['', Validators.required], 
      prenom: ['', Validators.required], 
      email: ['', [Validators.required, Validators.email]], 
    }); 
  } 
  async saveEtudiant() { 
    if (this.etudiantForm.invalid) { 
      const toast = await this.toastController.create({ 
        message: 'Veuillez remplir tous les champs correctement.', 
        duration: 2000, 
        color: 'danger' 
      }); 
      toast.present(); 
      return; 
    } 
    try { 
      await this.dbService.addEtudiant(this.etudiantForm.value); 
      const toast = await this.toastController.create({ 
        message: 'Étudiant ajouté avec succès !', 
        duration: 2000, 
        color: 'success' 
      }); 
      toast.present(); 
      this.router.navigateByUrl('/list');  
    } catch (e) { 
      console.error(e); 
      const toast = await this.toastController.create({ 
        message: 'Erreur lors de l\'ajout. L\'email est peut-être déjà utilisé.', 
        duration: 3000, 
        color: 'danger' 
      }); 
      toast.present(); 
    } 
  }
}