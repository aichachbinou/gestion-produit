import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categorie!: string;
  produitsFiltres: Produit[] = [];
  produits: Produit[] = [];
  showDeletePopup = false;
  produitASupprimer: Produit | null = null;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.categorie = params.get('categorie') || '';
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
  onFilterChanged(filtre: {min: number, max: number}) {
    this.produitsFiltres = this.produits.filter(p => {
      const prix = Number(p.price); // conversion string -> number
      return !isNaN(prix) && prix >= filtre.min && prix <= filtre.max;
    });
  }
  

  filtrerProduits() {
    if (!this.categorie) {
      this.produitsFiltres = this.produits;
    } else {
      this.produitsFiltres = this.produits.filter(
        (p: Produit) => p.category?.toLowerCase() === this.categorie.toLowerCase()
      );
    }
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
          this.filtrerProduits();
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
    this.produitASupprimer = null;
  }
}
