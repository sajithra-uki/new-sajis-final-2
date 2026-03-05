# SAJIS Nutrition App — Complete Frontend

## Project Structure

```
sajis_final/
  backend/       ← Your existing backend (unchanged)
  frontend/
    public/
      index.html
    src/
      assets/
        README.txt     ← HOW TO ADD YOUR LOGO (read this!)
        logo.png       ← PUT YOUR LOGO HERE
      components/
        Navbar.js      ← Top navigation bar with logo
        Footer.js      ← Site footer with links
      context/
        AuthContext.js ← Login/logout state
        CartContext.js ← Cart state
      pages/
        Home.js           ← Landing page with hero + categories
        Products.js       ← Shop with filter + search
        ProductDetail.js  ← Single product page
        Cart.js           ← Cart + checkout
        Login.js          ← Login form
        Register.js       ← Register form
        UserDashboard.js  ← My orders + edit profile
        BodyCarePage.js   ← Tips, BMI calculator, meal plans
        AdminPanel.js     ← Full admin: stats, orders, products, users
      utils/
        api.js    ← All API calls to backend
      App.js      ← Routes
      index.css   ← All styles
      index.js    ← Entry point
```

---

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env
# Edit .env and set your MONGODB_URI and JWT_SECRET
npm install
npm run dev
# → http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

---

## Pages

| Page | URL | Who can see it |
|------|-----|----------------|
| Home | / | Everyone |
| Shop | /products | Everyone |
| Product Detail | /products/:id | Everyone |
| Cart + Checkout | /cart | Everyone (login to order) |
| Login | /login | Everyone |
| Register | /register | Everyone |
| Body Care | /bodycare | Everyone |
| My Dashboard | /dashboard | Logged-in users |
| Admin Panel | /admin | Admins only |

---

## Adding Your Logo

1. Put your logo image file into:  `frontend/src/assets/logo.png`
2. Restart the frontend (`npm start`)
3. Logo appears in navbar, footer, login, and register pages

---

## Making a User Admin

After registering, open MongoDB Compass:
1. Open database `sajis` → collection `users`
2. Find your user → click Edit
3. Change `role` from `"user"` to `"admin"`
4. Save → log out → log back in
5. You'll see the Admin link in the navbar

---

## Adding Your Own Products

Log in as admin → go to `/admin` → click "Add Product" in the sidebar.

Fill in: name, description, price, category, calories, protein, image URL.
Click "Add Product" → it saves directly to MongoDB and appears on the site instantly.

No mock data. No seed scripts needed.

---

## Token Header

All protected routes automatically use:
```
x-auth-token: <token stored in localStorage>
```
This is handled automatically by `src/utils/api.js`. You don't need to do anything.
