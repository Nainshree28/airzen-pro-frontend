# 🌟 AIRZEN PRO — Single Product E-Commerce Frontend

A fully responsive, animated, premium single-product e-commerce frontend built as an assignment for **Rachyita Creative Advertising**.  
This project demonstrates polished UI, smooth UX, clean architecture, and a complete buying flow — from product → cart → checkout → payment → order confirmation.

---

## 🚀 Tech Stack

- **Next.js 14 (App Router)**
- **React + Framer Motion**
- **TailwindCSS**
- **Zustand (Cart state + LocalStorage persistence)**
- **React Hot Toast (Notifications)**

---

## ✨ Features Overview

### 🏠 Home Page
- Animated Hero section (Framer Motion)
- Modern dark-themed UI
- “Shop Now” & “Explore” CTAs
- Fully responsive layout
- Key Features section
- Product Gallery with hover animations
- Testimonials section
- Sticky glass-effect Navbar

---

### 🛍️ Product Flow
- Product Listing page (`/products`)
- Product Details page (`/product/[id]`)
- Add to Cart (with toast success)
- Cart badge displayed in Navbar
- LocalStorage cart persistence
- Increase / Decrease quantity
- Remove item functionality

---

### 🧾 Cart Page
- Shows item image, name, price, quantity
- Qty controls (+/−) with instant updates
- Remove button
- Total calculation
- Proceed to Checkout CTA

---

### 📦 Checkout Page
- Shipping Details Form (6 fields)
- Button **disabled** until form is filled
- Redirects back if cart is empty
- Order Summary with dynamic qty × price
- Toast feedback on errors & success
- Dark glass UI styling

---

### 💳 Payment Page
- Card Payment (dummy fields)
- UPI Payment
- Cash on Delivery
- Glass-morphism design
- “Complete Payment” → redirects to confirmation

---

### 🎉 Order Confirmation Page
- Animated success tick
- Thank-you message
- Clean centered layout
- Back to Home button

---

## 📱 Fully Responsive
Optimized for:

- Mobile  
- Tablet  
- Laptop  
- Large Screens  

Every section adapts cleanly using Tailwind’s responsive utilities.

---

## 📂 Project Structure

```
/app
  /products
  /product/[id]
  /cart
  /checkout
  /payment
  /confirmation

/components
  Navbar.jsx
  Hero.jsx
  Features.jsx
  Gallery.jsx
  Testimonial.jsx
  Footer.jsx
  ui/Button.jsx

/store
  useCartStore.js

/data
  products.js

/public
  (Product images & assets)
```

---

## 🔧 Running Locally

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Open in browser:
```
http://localhost:3000
```

---

## 🚀 Deployment

Build production version:
```bash
npm run build
```

Start production server:
```bash
npm run start
```

Or deploy directly via **Vercel Dashboard** (recommended).

---

## 📝 Notes for Reviewers
- Project intentionally uses **one product**, as required.
- Clean state management using **Zustand** with LocalStorage sync.
- Smooth UX, premium UI, and fully responsive.
- Codebase structured for clarity & scalability.

---

## 👤 Author
**Nainshree Verma**  
Full Stack Developer  
GitHub: https://github.com/Nainshree28

