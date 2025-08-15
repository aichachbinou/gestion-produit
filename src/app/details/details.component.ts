import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {
  produit?: Produit;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.produitService.getProduitById(id).subscribe({
        next: (data: any) => {
          console.log('Produit reçu:', data);
          // Adapter selon la structure de ta réponse API
          this.produit = data.resultat ? data.resultat : data;
        },
        error: (err) => console.error('Erreur chargement produit', err)
      });
    }
  }
}
