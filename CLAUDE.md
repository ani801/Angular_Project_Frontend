# CLAUDE.md — Inventory Marketplace Frontend

## Spec

Full spec is in SPEC.md. Read it completely before writing any code.
Follow it strictly — do not deviate.

## Stack

Angular 17 (standalone components), Angular Router, HttpClient,
RxJS, Firebase (FCM push notifications)

## Critical Rules

- Standalone components only — never NgModules
- Register authInterceptor via provideHttpClient(withInterceptors([]))
- Route guards use CanActivateFn functional style
- JWT token in localStorage, pending OTP email in sessionStorage
- Never set Content-Type manually when sending FormData
- SellerOtpComponent needs TWO setInterval timers — clear both in ngOnDestroy
- Sellers have no isVerified() — existence = verified
- Buyer verify route is /buyer/verify (not /verify)
- All API calls return Observables — subscribe in components

## API Base URL

http://localhost:3000

## Build Status

- [x] Step 1 — ng new . --routing --style=css --standalone
- [x] Step 2 — environment.ts + firebase.ts
- [x] Step 3 — auth.interceptor.ts
- [x] Step 4 — Route guards (BuyerAuth, SellerAuth, Guest)
- [x] Step 5 — TypeScript model interfaces
- [x] Step 6 — All services
- [x] Step 7 — Shared components (Navbar, ProductCard, ProductFilters, CartItem)
- [x] Step 8 — Public pages (Home, Products, ProductDetail)
- [x] Step 9 — Buyer pages (Login, Register, VerifyEmail, Cart, Orders, OrderDetail)
- [x] Step 10 — Seller auth pages (Login, Register, OTP, ForgotPassword, ResetPassword)
- [x] Step 11 — Seller dashboard pages (Dashboard, Products, ProductForm, ProductEdit, Categories)
- [x] Step 12 — Firebase push notifications + service worker
- [x] Step 13 — app.routes.ts with all routes and guards
