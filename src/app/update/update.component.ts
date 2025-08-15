import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {
  produitId!: string;
  form!: FormGroup;
   submitted = false;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    // Récupération de l'ID depuis l'URL
    this.produitId = this.route.snapshot.paramMap.get('id')!;

    // Initialisation du formulaire
    this.form = this.fb.group({
      reference: [0, Validators.required],
      name: ['', Validators.required],
      brand: [''],
      description: [''],
      volume: [''],
      price: ['', Validators.required],
      genre: [''],
      stock: [''],
      category: [''],
      productId: ['']
    });

    // Charger le produit depuis le backend
    if (this.produitId) {
     this.produitService.getProduitById(this.produitId).subscribe({
  next: (data: any) => {
    console.log('Réponse brute du backend:', data);

    const retrivedProduit = data.resultat; // ✅ on prend le bon objet

    if (retrivedProduit) {
      this.form.patchValue({
        reference: retrivedProduit.reference,
        name: retrivedProduit.name,
        brand: retrivedProduit.brand,
        description: retrivedProduit.description,
        volume: retrivedProduit.volume,
        price: retrivedProduit.price,
        genre: retrivedProduit.genre,
        stock: retrivedProduit.stock,
        category: retrivedProduit.category,
        productId: retrivedProduit.id
      });
    }
  },
  error: (err) => console.error('Erreur de chargement produit', err)
});

    }
  }
      onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        this.form.patchValue({
          genre: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.valid) {
      const updatedProduit: Produit = {
        ...this.form.value,
        productId: this.produitId
      };

      this.produitService.updateProduit(updatedProduit).subscribe({
        next: () => {
          console.log('Produit mis à jour avec succès');
          this.router.navigate(['/carte']);
        },
        error: (err) => console.error('Erreur de mise à jour', err)
      });
    } else {
      console.warn('Formulaire invalide');
    }
  }
}
