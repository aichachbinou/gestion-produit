import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Produit {
  id?: string;          
  reference: number;
  name: string;
  brand: string;
  description: string;
  volume: string;
  price: string;
  genre: string; //image
  stock: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'http://localhost:8080/api/product';

  constructor(private http: HttpClient) {}

  getProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiUrl);
  }
  getProduitById(id: any): Observable<Produit> {
    return this.http.get<Produit>(this.apiUrl + '/' + id);
  }
   

   addProduit(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiUrl, produit);
  }


  updateProduit(produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(this.apiUrl, produit, {
      headers: { 'Content-Type' : 'application/json' }
    });
  }



  deleteProduit(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
