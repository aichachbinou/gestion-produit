import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  brands: string[] = [];
  categorys: string[] = [];

  @Output() filterChanged = new EventEmitter<{min: number, max: number}>();
  @Output() brandChanged = new EventEmitter<string>();
  @Output() categoryChanged = new EventEmitter<string>();

  minPrice: number = 0;
  maxPrice: number = 500;

  constructor(private produitService: ProduitService, private router: Router) {}

ngOnInit() {
  this.produitService.getProduits().subscribe((data: any) => {
    const allBrands = data.resultat.items.map((p: any) => String(p.brand));
    this.brands = [...new Set(allBrands)] as string[];
    const allCategorys = data.resultat.items.map((c: any) => String(c.category));
    this.categorys = [...new Set(allCategorys)] as string[];
  });
}



  appliquerFiltre() {
    this.filterChanged.emit({ min: this.minPrice, max: this.maxPrice });
  }

 filtrerParMarque(brand: string) {
  const urlBrand = brand.replace(/ /g, '-'); // ✅ Remplace espaces par tirets
  this.brandChanged.emit(brand);
  this.router.navigate(['/brand', urlBrand]);
}

  filtrerParCategory(category: string) {
    this.categoryChanged.emit(category);
    this.router.navigate(['/category', category]);
  }
}
