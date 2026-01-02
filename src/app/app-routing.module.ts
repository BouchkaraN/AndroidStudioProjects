import { NgModule } from '@angular/core'; 
import { PreloadAllModules, RouterModule, Routes } from '@angular/router'; 
const routes: Routes = [ 
  { 
    path: '', 
    redirectTo: 'list', // Rediriger la racine vers la liste 
    pathMatch: 'full' 
  }, 
  { 
    path: 'list', 
    loadChildren: () => import('./pages/list/list.module').then( m => 
m.ListPageModule) 
  }, 
  { 
    path: 'add', 
    loadChildren: () => import('./pages/add/add.module').then( m => 
m.AddPageModule) 
  }, 
  { 
    path: 'edit/:id', // Route avec paramètre ID 
    loadChildren: () => import('./pages/edit/edit.module').then( m => 
m.EditPageModule) 
  },   {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then( m => m.HomePageModule)
  },

]; 
@NgModule({ 
  imports: [ 
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }) 
  ], 
  exports: [RouterModule] 
}) 
export class AppRoutingModule { } 