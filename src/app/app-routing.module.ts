import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarteComponent } from './carte/carte.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { UpdateComponent } from './update/update.component';
import { AddComponent } from './add/add.component';
import { DetailsComponent } from './details/details.component';
import { CategoryComponent } from './category/category.component';
import { BrandComponent } from './brand/brand.component';


const routes: Routes = [  { path: 'home' , component: HomeComponent},
  
  { path: 'brand/:brandName', component: BrandComponent },
  
  { path: 'carte' , component: CarteComponent},
  { path: 'about' , component: AboutComponent},
  
  { path: 'update/:id' , component: UpdateComponent},
  { path: 'add' , component: AddComponent},
  { path: 'details/:id', component: DetailsComponent },
  
  { path: 'category/:categorie' , component:CategoryComponent},

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
