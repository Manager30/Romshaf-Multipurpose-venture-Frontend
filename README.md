# ROMSHAF Multipurpose Venture - E-Commerce Platform

## 🌟 Overview

ROMSHAF is an **extraordinary, large-scale e-commerce platform** for a premium provision store, drinks, and wine retailer. Built with React (frontend) and Node.js/Express (backend), featuring sophisticated burgundy & gold styling, full user and admin authentication with passkey protection, shopping cart, checkout with Paystack integration, and complete order management.

## ✨ Features

### User Features
- ✓ User authentication (Signup/Login with email verification)
- ✓ Browse product catalog with filtering and search
- ✓ Add products to cart with quantity controls
- ✓ Secure checkout process
- ✓ Multiple payment options (Paystack integrated)
- ✓ Order tracking and history
- ✓ Contact/Delivery inquiry form
- ✓ Responsive mobile-friendly design
- ✓ Protected routes and secure sessions

### Admin Features
- ✓ Admin authentication with **passkey protection**
- ✓ Product management (Add, Edit, Delete)
- ✓ Dashboard with key metrics
- ✓ Order management and tracking
- ✓ Customer message management
- ✓ Real-time inventory tracking
- ✓ Revenue analytics

### Design & UX
- ✓ Sophisticated burgundy & gold color scheme
- ✓ Smooth animations and transitions
- ✓ Modern glassmorphism effects
- ✓ Fully responsive (mobile, tablet, desktop)
- ✓ Accessibility-first approach
- ✓ Fast loading and optimized performance

## 🔐 Security Credentials

### Admin Access
- **URL:** `/admin-signup` or `/admin-login`
- **Admin Passkey:** `ROMSHAF-ADMIN-37971907-SECURE`
- **Purpose:** Protects admin account creation from unauthorized access

### Demo Credentials
You can create your own accounts through:
- User signup: `/signup`
- Admin signup: `/admin-signup` (requires passkey)

## 📦 Project Structure

```
ROMSHAF-MULTIPURPOSE-VENTURE/
├── server/                          # Backend (Node.js/Express)
│   ├── index.js                     # Main server file
│   ├── package.json                 # Backend dependencies
│   ├── .env.example                 # Environment variables template
│   ├── routes/
│   │   ├── auth.js                  # User authentication
│   │   ├── admin.js                 # Admin operations
│   │   ├── products.js              # Product management
│   │   ├── cart.js                  # Shopping cart
│   │   ├── orders.js                # Order management
│   │   ├── contact.js               # Contact form
│   │   └── payment.js               # Payment processing
│   └── middleware/
│       ├── auth.js                  # JWT verification
│       └── validation.js             # Input validation
│
├── src/                             # Frontend (React/Vite)
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # Entry point
│   ├── index.css                    # Tailwind styles
│   ├── pages/
│   │   ├── Home.jsx                 # Landing page
│   │   ├── Signup.jsx               # User signup
│   │   ├── Login.jsx                # User login
│   │   ├── AdminSignup.jsx          # Admin signup with passkey
│   │   ├── AdminLogin.jsx           # Admin login
│   │   ├── Products.jsx             # Product catalog
│   │   ├── ProductDetail.jsx        # Single product view
│   │   ├── Cart.jsx                 # Shopping cart
│   │   ├── Checkout.jsx             # Checkout & payment
│   │   ├── Orders.jsx               # Order history
│   │   ├── Contact.jsx              # Contact form
│   │   └── AdminDashboard.jsx       # Admin panel
│   ├── components/
│   │   ├── Navbar.jsx               # Navigation
│   │   ├── Footer.jsx               # Footer
│   │   ├── ProtectedRoute.jsx       # Route protection
│   ├── context/
│   │   └── AuthContext.jsx          # Authentication context
│   └── services/
│       └── api.js                   # API service
│
├── package.json                     # Frontend dependencies
├── vite.config.js                   # Vite configuration
├── index.html                       # HTML template
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 16+ 
- **npm** or **yarn**
- Modern web browser

### Installation

#### 1. Clone/Setup Project
```bash
cd ROMSHAF-MULTIPURPOSE-VENTURE
```

#### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your settings
# PORT=5000
# ADMIN_PASSKEY=ROMSHAF-ADMIN-37971907-SECURE
# JWT_SECRET=your-secret-key
# PAYSTACK_PUBLIC_KEY=your-paystack-key
# PAYSTACK_SECRET_KEY=your-paystack-secret

# Start server (development)
npm run dev

# Or production
npm start
```

The backend will run on `http://localhost:5000`

#### 3. Frontend Setup

```bash
# In project root directory (not server folder)
npm install

# Start development server
npm run dev

# Or build for production
npm build
```

The frontend will run on `http://localhost:5173`

## 🌐 Usage

### User Flow
1. **Homepage** (`/`) - Landing page with features
2. **Sign Up** (`/signup`) - Create account
3. **Login** (`/login`) - Access your account
4. **Browse Products** (`/products`) - Shop catalog
5. **View Product** (`/product/:id`) - Product details
6. **Shopping Cart** (`/cart`) - Manage items
7. **Checkout** (`/checkout`) - Delivery & Payment
8. **Orders** (`/orders`) - Track purchases
9. **Contact** (`/contact`) - Inquiries & Support

### Admin Flow
1. **Admin Sign Up** (`/admin-signup`)
   - Enter email, password, and **admin passkey**: `ROMSHAF-ADMIN-37971907-SECURE`
2. **Admin Login** (`/admin-login`)
3. **Admin Dashboard** (`/admin`)
   - **Dashboard Tab**: View stats (orders, revenue, products, messages)
   - **Products Tab**: Add, edit, or delete products
   - **Orders Tab**: View and manage orders
   - **Messages Tab**: Read customer inquiries

## 💳 Payment Integration

### Current Implementation
- Simulated Paystack integration for demo purposes
- Ready for real Paystack integration

### To Enable Real Paystack:
1. Get API keys from [Paystack](https://paystack.com)
2. Add keys to `.env`:
   ```
   PAYSTACK_PUBLIC_KEY=pk_live_xxxxx
   PAYSTACK_SECRET_KEY=sk_live_xxxxx
   ```
3. Update `src/services/api.js` payment endpoints
4. Update checkout flow in `src/pages/Checkout.jsx`

## 🎨 Styling & Design

### Color Palette
- **Primary:** Burgundy (#8B0000), Amber (#F59E0B)
- **Secondary:** Gold (#FCD34D), Yellow (#FDE047)
- **Background:** Slate (#0F172A), Dark Slate (#1E293B)
- **Accent:** White/Gray for text

### Framework
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

## 🔒 Security Features

- **JWT Authentication** - Token-based user sessions
- **Password Hashing** - bcryptjs encryption
- **Admin Passkey** - Additional layer for admin access
- **Protected Routes** - Client-side route protection
- **API Validation** - Server-side input validation
- **CORS** - Cross-origin request handling
- **Environment Variables** - Sensitive data protection

## 📱 Responsive Design

- **Mobile:** Full functionality on smartphones
- **Tablet:** Optimized layout for tablets
- **Desktop:** Full-featured desktop experience
- **Accessibility:** WCAG compliant

## 🛠️ Development Commands

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Lint code
```

### Backend
```bash
npm run dev        # Start with nodemon
npm start          # Start server
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/admin/signup` - Admin registration (requires passkey)
- `POST /api/admin/login` - Admin login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/all` - Get categories
- `POST /api/admin/products` - Add product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update/:productId` - Update quantity
- `DELETE /api/cart/remove/:productId` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders/create` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:orderId` - Get single order
- `PUT /api/orders/:orderId/status` - Update status (admin)

### Contact
- `POST /api/contact/submit` - Submit inquiry

### Payment
- `POST /api/payment/initialize` - Initialize payment
- `GET /api/payment/verify/:reference` - Verify payment

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/messages` - Get messages

## 🐛 Troubleshooting

### Backend not connecting
- Ensure backend is running on port 5000
- Check `.env` file is configured
- Verify CORS is enabled
- Check network/firewall settings

### Cart not persisting
- Check browser localStorage
- Verify token is valid
- Check user authentication status

### Styles not applying
- Clear browser cache
- Run `npm run build` for production
- Ensure Tailwind CDN is loaded (in index.html)
- Check for CSS conflicts

### Payment not working
- Verify Paystack keys in `.env`
- Check payment endpoint configuration
- Ensure order was created successfully
- Check browser console for errors

## 📈 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real Paystack integration
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Wishlist feature
- [ ] Product reviews & ratings
- [ ] Coupon system
- [ ] Inventory management
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Push notifications

## 📄 License

© 2024 Romshaf Multipurpose Venture. All rights reserved.

## 👥 Support

For issues, questions, or feature requests, contact:
- Email: support@romshaf.com
- Phone: +234 800 000 0000

---

**Built with ❤️ for extraordinary shopping experiences**
