import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';
import { BuyerAuthService } from '../../services/buyer-auth.service';
import { SellerAuthService } from '../../services/seller-auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  constructor(
    public buyerAuth: BuyerAuthService,
    public sellerAuth: SellerAuthService,
    private router: Router
  ) {}

  // Logs the buyer out and sends them back to the home page
  logoutBuyer() {
    this.buyerAuth.logout().subscribe(() => this.router.navigate(['/']));
  }

  // Logs the seller out and sends them back to the home page
  logoutSeller() {
    this.sellerAuth.logout().subscribe(() => this.router.navigate(['/']));
  }
}
