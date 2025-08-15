import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-brand',
  templateUrl: './brand.component.html',
  styleUrls: ['./brand.component.css']
})
export class BrandComponent implements OnInit {
  produits: Produit[] = [];
  produitsFiltres: Produit[] = [];  // Pour appliquer filtres si besoin
  brandName!: string;

  showDeletePopup = false;
  produitASupprimer: Produit | null = null;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

   ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    // ✅ Convertit les tirets en espaces pour l'affichage
    this.brandName = (params.get('brandName') || '').replace(/-/g, ' ');
    this.loadProduits();
  });
}


   // Charger tous les produits puis filtrer
  loadProduits() {
    this.produitService.getProduits().subscribe({
      next: (data: any) => {
        console.log('Réponse API:', data);
        this.produits = data.resultat.items || [];
        this.filtrerProduits();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
      }
    });
  }
   filtrerProduits() {
    if (!this.brandName) {
      this.produitsFiltres = this.produits;
    } else {
      this.produitsFiltres = this.produits.filter(
        (p: Produit) => p.brand?.toLowerCase() === this.brandName.toLowerCase()
      );
    }
  }
   onFilterChanged(filtre: {min: number, max: number}) {
    this.produitsFiltres = this.produits.filter(p => {
      const prix = Number(p.price); // conversion string -> number
      return !isNaN(prix) && prix >= filtre.min && prix <= filtre.max;
    });
  }


  openDeletePopup(produit: Produit) {
    this.produitASupprimer = produit;
    this.showDeletePopup = true;
  }

  handleConfirmDelete() {
    if (this.produitASupprimer?.id) {
      this.produitService.deleteProduit(this.produitASupprimer.id).subscribe({
        next: () => {
          console.log('Suppression réussie');
          this.produits = this.produits.filter(p => p.id !== this.produitASupprimer!.id);
          this.produitsFiltres = [...this.produits];
          this.showDeletePopup = false;
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
          this.showDeletePopup = false;
        }
      });
    }
  }

  handleCancelDelete() {
    this.showDeletePopup = false;
  }
}
