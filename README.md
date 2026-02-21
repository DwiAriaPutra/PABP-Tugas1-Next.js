# My E-commerce App

This is a simple e-commerce application boilerplate created using Next.js 14 (App Router), TypeScript, Tailwind CSS, and Zustand for state management. It fetches product data from [fakestoreapi.com](https://fakestoreapi.com/).

## Project Structure

- `src/app`: Contains the main application routes and layout, including routes demonstrating different rendering techniques.
    - `/`: Home page.
    - `/products`: Displays a list of all products (Static Site Generation - SSG).
    - `/products/[id]`: Displays details for a specific product (Server-Side Rendering - SSR).
    - `/search`: A product search page (Client-Side Rendering - CSR).
- `src/components`: Reusable React components (e.g., `ProductCard`, `CartIndicator`).
- `src/lib`: Utility functions and API integrations (e.g., `fakestoreApi.ts`).
- `src/store`: Zustand stores for global state management (e.g., `cartStore.ts`).

## Features

-   **Different Rendering Techniques**: Demonstrates SSG (`/products`), SSR (`/products/[id]`), and CSR (`/search`).
-   **Shopping Cart (Zustand)**: Integrated Zustand for client-side cart management.
    -   "Add to Cart" button on product cards.
    -   Cart item count displayed in the navigation bar.
-   **Loading Indicators**:
    -   SSR Product Details page (`/products/[id]`) shows a spinning loader while data fetches.
    -   CSR Search page (`/search`) shows "Loading products..." during client-side fetching.

## Getting Started

Follow these steps to set up and run the project locally:

1.  **Navigate to the project directory:**

    ```bash
    cd my-ecommerce-app
    ```

2.  **Install dependencies:**
    (This step was already performed during project creation, but can be re-run if needed)

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Next Steps

You can now expand on this boilerplate to add more features such as:

-   Implement a dedicated cart page to view and manage cart items.
-   Add functionality to increase/decrease item quantities in the cart.
-   Implement a checkout process.
-   Refine UI/UX with more advanced Tailwind CSS.
-   User authentication.
