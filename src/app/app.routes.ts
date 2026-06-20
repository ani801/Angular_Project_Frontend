import { Routes } from '@angular/router';
import { buyerAuthGuard } from './guards/buyer-auth.guard';
import { sellerAuthGuard } from './guards/seller-auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
  // Public
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products.component').then(m => m.ProductsComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
  },

  // Buyer auth — guest only
  {
    path: 'buyer/login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/buyer/buyer-login/buyer-login.component').then(m => m.BuyerLoginComponent)
  },
  {
    path: 'buyer/register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/buyer/buyer-register/buyer-register.component').then(m => m.BuyerRegisterComponent)
  },

  // Buyer verify — open to all (handles ?token= query param)
  {
    path: 'buyer/verify',
    loadComponent: () => import('./pages/buyer/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
  },

  // Buyer protected — verified buyer only
  {
    path: 'buyer/cart',
    canActivate: [buyerAuthGuard],
    loadComponent: () => import('./pages/buyer/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'buyer/orders',
    canActivate: [buyerAuthGuard],
    loadComponent: () => import('./pages/buyer/orders/orders.component').then(m => m.OrdersComponent)
  },
  {
    path: 'buyer/orders/:id',
    canActivate: [buyerAuthGuard],
    loadComponent: () => import('./pages/buyer/order-detail/order-detail.component').then(m => m.OrderDetailComponent)
  },

  // Seller auth — guest only
  {
    path: 'seller/login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/seller/seller-login/seller-login.component').then(m => m.SellerLoginComponent)
  },
  {
    path: 'seller/register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/seller/seller-register/seller-register.component').then(m => m.SellerRegisterComponent)
  },
  {
    path: 'seller/verify-otp',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/seller/seller-otp/seller-otp.component').then(m => m.SellerOtpComponent)
  },
  {
    path: 'seller/forgot-password',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/seller/seller-forgot-password/seller-forgot-password.component').then(m => m.SellerForgotPasswordComponent)
  },
  {
    path: 'seller/reset-password',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/seller/seller-reset-password/seller-reset-password.component').then(m => m.SellerResetPasswordComponent)
  },

  // Seller dashboard — verified seller only
  {
    path: 'seller/dashboard',
    canActivate: [sellerAuthGuard],
    loadComponent: () => import('./pages/seller/seller-dashboard/seller-dashboard.component').then(m => m.SellerDashboardComponent)
  },
  {
    path: 'seller/products',
    canActivate: [sellerAuthGuard],
    loadComponent: () => import('./pages/seller/seller-products/seller-products.component').then(m => m.SellerProductsComponent)
  },
  {
    path: 'seller/products/new',
    canActivate: [sellerAuthGuard],
    loadComponent: () => import('./pages/seller/seller-product-form/seller-product-form.component').then(m => m.SellerProductFormComponent)
  },
  {
    path: 'seller/products/:id/edit',
    canActivate: [sellerAuthGuard],
    loadComponent: () => import('./pages/seller/seller-product-edit/seller-product-edit.component').then(m => m.SellerProductEditComponent)
  },
  {
    path: 'seller/categories',
    canActivate: [sellerAuthGuard],
    loadComponent: () => import('./pages/seller/seller-categories/seller-categories.component').then(m => m.SellerCategoriesComponent)
  },

  // Fallback
  { path: '**', redirectTo: '' }
];
