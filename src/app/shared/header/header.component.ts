import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent {
  constructor( private router:Router){

  }
    showLogoutPopup = false;

  handleLogout(confirmed: boolean) {
    this.showLogoutPopup = false;
    if (confirmed) {
      // Ici tu fais le vrai logout
      console.log('User confirmed logout');
      // this.authService.logout();
      // this.router.navigate(['/login']);
    }
  }
  showSearchBar = false;

 

  goToCard() {
  this.router?.navigate(['/carte']);
}
handleCancelLogout() {
    this.showLogoutPopup = false;
  }
}
