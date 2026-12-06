
# CampusEats – Campus Food Ordering System

## 1. Project Overview

CampusEats is a web-based food ordering application developed using React. It allows students to explore food vendors, browse menus, add food items to their shopping cart, place orders, and view their order history.

The application aims to provide a convenient and user-friendly food ordering experience for students within the campus environment.

**Live Website:** https://campuseats-2410829.web.app

## 2. Main Features

- **User Authentication:** Register and log in using Firebase Authentication.
- **Vendor Listing:** Browse available food vendors.
- **Vendor Menu:** View food items, descriptions, prices, and availability.
- **Menu Search:** Search for food items by name, description, or category.
- **Shopping Cart:** Add, remove, and update food item quantities.
- **Checkout:** Submit orders through the checkout form with input validation.
- **Order History:** View previously placed orders.
- **Recently Viewed:** Revisit up to five recently viewed menu items, with duplicate removal and newest-first ordering.
- **Data Persistence:** Store cart data using browser localStorage and Recently Viewed data using Cloud Firestore.
- **Performance Optimisation:** Use React memoization and lazy loading to improve application performance.
- **Automated Testing:** Use Vitest and React Testing Library to test application functionality.

## 3. Technologies Used

- React
- JavaScript
- React Router
- Vite
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting
- Vitest
- React Testing Library
- HTML and CSS
- Browser localStorage

## 4. Installation and Setup

To run CampusEats locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Luqmanazz/campuseats-2410829.git
   ```

2. Navigate into the project directory:

   ```bash
   cd campuseats-2410829
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your Firebase environment variables in `.env.local`.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in the terminal.

To run automated tests:

```bash
npm run test:run
```

To create a production build:

```bash
npm run build
```

To deploy the application to Firebase:

```bash
npm run deploy
```

## 5. My Own Shop

**Vendor Name:** Barakah Cafe

**Owner:** 2410829

**Location:** Mahallah Siddiq, Block B

Barakah Cafe is my original vendor contribution to CampusEats. It contains eight menu items across four categories:

- Rice
- Noodles
- Bread
- Drinks

## 6. Vendor Data Credits

The following vendors use shop and menu data contributed by other students. Credit is given to their respective original owners.

| Vendor Name | Original Owner's Matric Number |
|---|---:|
| Kopi Cup | 2418784 |
| Saruwar Café | 2411147 |
| ZUL.CO Signature | 2418793 |
| Chef Haddif Expert | 2412181 |
| Kafe Mahallah Uthman | 2411391 |
| Ayam Gepuk Amara | 2411391 |
| Haziq sedap | 2411337 |
| Kafe Shafiq | 2410465 |
| Hannah's Cafe | 2416644 |

## 7. Project Information

- **Course:** BICS 3301 – Cross Platform Software Development
- **Project:** CampusEats
- **Student Matric Number:** 2410829
- **Milestone:** M2 – Performance, Testing and Firebase Hosting
- **GitHub Repository:** https://github.com/Luqmanazz/campuseats-2410829
- **Live Website:** https://campuseats-2410829.web.app
