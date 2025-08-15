import { Component, OnInit } from '@angular/core';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-carte',
  templateUrl: './carte.component.html',
  styleUrls: ['./carte.component.css']
})
export class CarteComponent implements OnInit {
  showDeletePopup = false;
  produitASupprimer: Produit | null = null;
  produits: Produit[] = [];
  filteredProduits: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits() {
    this.produitService.getProduits().subscribe({
      next: (data: any) => {
        console.log('Réponse API:', data);
        this.produits = data.resultat.items;
        this.filteredProduits = [...this.produits]; // copie initiale
      }
    });
  }

  onFilterChanged(filtre: {min: number, max: number}) {
    this.filteredProduits = this.produits.filter(p => {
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
          this.filteredProduits = [...this.produits]; // mise à jour après suppression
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
