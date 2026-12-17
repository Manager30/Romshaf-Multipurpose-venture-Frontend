# ROMSHAF Multipurpose Venture — E-Commerce Platform

A large-scale e-commerce platform for a premium provision store, drinks and wine retailer in Nigeria. React frontend with a Node.js/Express backend, full user and admin authentication, shopping cart, Paystack checkout and complete order management.

## Stack
React · Vite · Tailwind CSS · Node.js · Express · JWT · Paystack

## Features
### Customers
- Sign up / login with email verification
- Browse product catalogue with filtering and search
- Cart with quantity controls, secure checkout (Paystack), order tracking and history
- Contact / delivery inquiry form
- Responsive, mobile-friendly design with protected routes

### Admin
- Admin authentication with passkey protection (see Security design)
- Product management (add, edit, delete), inventory tracking
- Dashboard with key metrics, order management, customer messages, revenue analytics

## Security design
- **Admin passkey protection:** creating an admin account requires an admin passkey. The passkey is set only in the backend environment variable `ADMIN_PASSKEY` — it is never committed to this repository or published anywhere
- **JWT authentication** with bcrypt password hashing
- **API validation** on server endpoints, CORS configuration, protected client routes
- **Payment integrity:** Paystack keys held in environment variables; order/payment state verified server-side
- **Secrets hygiene:** `.env` files are gitignored; only `.env.example` templates with placeholder values belong in the repo

## Run locally
npm install, copy .env.example to .env and set VITE_API_URL to your backend URL, then npm run dev (http://localhost:5173). Backend runs separately on http://localhost:5000 with PORT, ADMIN_PASSKEY, JWT_SECRET and Paystack keys set in its own .env.

## Environment variables
Frontend: `VITE_API_URL`. Backend: `PORT`, `ADMIN_PASSKEY`, `JWT_SECRET`, `PAYSTACK_PUBLIC_KEY`, `PAYSTACK_SECRET_KEY`. Never commit real values.

## Author
Munirudeen Abdulrasak — Application Security Engineer & Full-Stack Developer
Portfolio: https://cybmanager-portfolio.vercel.app · GitHub: https://github.com/Manager30
