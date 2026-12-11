# KARTLY

## 🌐 Live Demo

🚀 **Kartly – Online Shopping Website**

[Click here to visit Kartly](https://kartly-website.netlify.app/)

🔗 Live Website: https://kartly-website.netlify.app/

E-commerce storefront for Milestone Project 2, built with React, Vite, React Router, Context API and custom CSS. Products come live from https://fakestoreapi.com.

## Features
Product grid with images, prices and ratings; search; category filter; price sorting; details page; cart with quantity controls, totals and navbar badge; localStorage persistence; loading, error and empty states; checkout with form validation and order confirmation; 404 page; responsive layout.

## Run (Windows)
Install Node.js LTS, open a terminal in this folder, then:

    npm.cmd install
    npm.cmd run dev
    npm.cmd run build
    npm.cmd run preview

## Folder structure
    src/components  reusable UI
    src/context     cart state (Context API)
    src/hooks       useFetch (loading, error, retry)
    src/pages       Home, ProductDetails, Cart, NotFound

## Push to GitHub
Create an empty repository named `kartly` on github.com, then:

    git init
    git add .
    git commit -m "KARTLY storefront"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/kartly.git
    git push -u origin main

## Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. Add New > Project, then import `kartly`.
3. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Click Deploy. `vercel.json` makes page refreshes work on every route.

## Note
This is a demo store: checkout creates an order ID in the browser. No payment is taken and no order is sent to a server.
