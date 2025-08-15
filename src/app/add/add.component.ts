import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProduitService, Produit } from '../services/produit.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {
  form!: FormGroup;
  message = '';
    submitted = false;
  imagePreview: string | ArrayBuffer | null = null;


  constructor(
    private fb: FormBuilder,
    private produitService: ProduitService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      reference: [0, Validators.required],
      name: ['', Validators.required],
      brand: [''],
      description: [''],
      volume: [''],
      price: ['', Validators.required],
      genre: ['', Validators.required],  // chemin image ou URL
      stock: [''],
      category: ['']
    });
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
      const produit: Produit = this.form.value;
      this.produitService.addProduit(produit).subscribe({
        next: () => {
          this.router.navigate(['/carte']);
        },
        error: (err) => {
          console.error('Error adding product', err);
          this.message = ' Error adding product';
        }
      });
    } else {
      this.message = 'Please fill out the form correctly';
    }
  }
}
