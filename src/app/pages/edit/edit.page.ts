import { Component, OnInit } from '@angular/core'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { DatabaseService } from 'src/app/services/database.service'; 
import { ActivatedRoute, Router } from '@angular/router'; 
import { ToastController } from '@ionic/angular'; 
import { Etudiant } from 'src/app/models/etudiant.model'; 
@Component({ 
  selector: 'app-edit', 
  templateUrl: './edit.page.html', 
  styleUrls: ['./edit.page.scss'], 
  standalone:false, 
}) 
export class EditPage implements OnInit { 
  etudiantForm!: FormGroup; 
  etudiantId!: number; 
  constructor( 
    private fb: FormBuilder, 
    private dbService: DatabaseService, 
    private router: Router, 
    private route: ActivatedRoute, 
    private toastController: ToastController 
  ) {} 
  ngOnInit() { 
    this.etudiantForm = this.fb.group({ 
      nom: ['', Validators.required], 
      prenom: ['', Validators.required], 
      email: ['', [Validators.required, Validators.email]], 
    }); 
    this.route.paramMap.subscribe(params => { 
      const idParam = params.get('id'); 
      if (idParam) { 
        this.etudiantId = +idParam; 
        this.loadEtudiant(this.etudiantId); 
      } 
    }); 
  } 
  async loadEtudiant(id: number) { 
    const etudiant = await this.dbService.getEtudiantById(id); 
    if (etudiant) { 
      this.etudiantForm.patchValue(etudiant); 
    } else { 
      const toast = await this.toastController.create({ 
        message: 'Étudiant non trouvé.', 
        duration: 2000, 
        color: 'warning'
          }); 
      toast.present(); 
      this.router.navigateByUrl('/list'); 
    } 
  } 
  async updateEtudiant() { 
    if (this.etudiantForm.invalid) { 
      const toast = await this.toastController.create({ 
        message: 'Veuillez remplir tous les champs correctement.', 
        duration: 2000, 
        color: 'danger' 
      }); 
      toast.present(); 
      return; 
    } 
    const updatedEtudiant: Etudiant = { 
      id: this.etudiantId, 
      ...this.etudiantForm.value 
    }; 
    try { 
      await this.dbService.updateEtudiant(updatedEtudiant); 
      const toast = await this.toastController.create({ 
        message: 'Étudiant mis à jour avec succès !', 
        duration: 2000, 
        color: 'success' 
      }); 
      toast.present(); 
      this.router.navigateByUrl('/list'); 
    } catch (e) { 
      console.error(e); 
      const toast = await this.toastController.create({ 
        message: 'Erreur lors de la mise à jour. L\'email est peut-être déjà utilisé.', 
        duration: 3000, 
        color: 'danger' 
      }); 
      toast.present(); 
    } 
  } 
} 