# AI Usage Log – CampusEats

## Week 1: Project Understanding and React Fundamentals

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding the CampusEats assignment requirements, reviewing the existing React project structure, understanding basic React concepts, and planning the implementation tasks.
- **What I kept, changed or rejected, and why:** I used the step-by-step explanations to understand the project requirements and identify the main components needed for CampusEats. I followed the suggested development sequence and checked the implementation against the laboratory instructions. I made sure the application structure and interface remained consistent with the provided starter project.
- **One thing the AI got wrong and how I fixed it:** Some early suggestions did not fully match the existing starter project structure. I reviewed the provided files and assignment instructions, adjusted the implementation to fit the project, and tested the application locally.

## Week 2: Components, Props and State

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding React props and state, creating vendor data in `vendors.js`, displaying menu items using `.map()`, implementing vendor selection, and updating the shopping cart counter.
- **What I kept, changed or rejected, and why:** I used the guidance to create reusable components, display menu items dynamically, switch between vendors, and update the cart counter when items were added. I also adjusted component CSS class names to match the provided starter stylesheet and maintain the intended interface design.
- **One thing the AI got wrong and how I fixed it:** The initial component updates did not use some of the CSS class names from the provided stylesheet. This caused some buttons and interface elements to lose their intended styling. I corrected the class names and tested the application again.

## Week 3: React Hooks and Application Functionality

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding React `useEffect`, fetching vendor data from a JSON file, managing cart quantities, calculating cart totals, implementing checkout form validation, and handling loading and error states.
- **What I kept, changed or rejected, and why:** I used the guidance to load vendor data from `public/api/vendors.json`, manage cart items and quantities, calculate totals dynamically, and validate checkout forms before placing orders. I also adjusted component structures and CSS class names to match the existing stylesheet and maintain a consistent interface.
- **One thing the AI got wrong and how I fixed it:** Some suggested component updates did not fully match the CSS class names used in the starter stylesheet. I reviewed the existing styles, corrected the class names, and tested the production build to confirm that the interface displayed correctly.

## Week 4: Custom Hooks, Routing and Local Storage

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding and implementing custom hooks, `localStorage` persistence, React Router, Cart Context, vendor pages, order history, menu search, and the initial Recently Viewed feature.
- **What I kept, changed or rejected, and why:** I used the step-by-step guidance to separate reusable logic into custom hooks, share cart and order states through Context, implement navigation between pages, and persist cart, orders, and recently viewed menu items using `localStorage`. I also implemented menu search and improved the styling of the search input and order cards.
- **One thing the AI got wrong and how I fixed it:** The existing `VendorCard` component still used the old `onSelect` approach, which prevented proper navigation to the vendor menu page. I changed the component to use React Router `Link` and tested the navigation in the browser. I also adjusted the styling after checking the rendered interface.

## Week 5: Firebase Authentication and User Management

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding and implementing Firebase Authentication, email and password registration and login, Google sign-in, logout functionality, authentication context, protected routes, and user-specific Recently Viewed functionality.
- **What I kept, changed or rejected, and why:** I followed the guidance to configure Firebase Authentication, create reusable authentication functions using `AuthContext` and `AuthProvider`, implement login and registration pages, and protect the Cart and Orders pages from unauthenticated users. I also updated Recently Viewed and Cart functionality to use separate `localStorage` keys for each authenticated user based on their UID. This helped prevent users from sharing personal cart and browsing data. I tested registration, login, logout, browser refreshes, protected routes, and user data separation using different accounts.
- **One thing the AI got wrong and how I fixed it:** The initial logout implementation attempted to remove a `localStorage` key that did not match the original key used by the Recently Viewed feature. As a result, previously viewed items remained visible after logout. I checked the `useRecentlyViewed` and `useLocalStorage` hooks, corrected the storage key handling, and tested the functionality using different accounts. I also updated CartProvider to use user-specific storage keys for carts and orders.

## Week 6: Cloud Firestore and Real-Time Data

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding and implementing Cloud Firestore integration, seeding vendor and menu data, real-time vendor and menu updates using `onSnapshot()`, placing and tracking orders, updating pickup times, cancelling orders, and migrating Recently Viewed from `localStorage` to Firestore.
- **What I kept, changed or rejected, and why:** I followed the guidance to connect CampusEats to Cloud Firestore, seed vendor and menu data, retrieve live updates, save customer orders, track order status, update pickup times, and cancel orders. I migrated Recently Viewed to a user-specific Firestore document under `recent/{uid}`. The feature maintains a maximum of five unique items, places the newest viewed item first, and uses `onSnapshot()` to synchronize updates in real time. I tested the functionality by refreshing the application, viewing menu items again, and checking the stored data across different browsers.
- **One thing the AI got wrong and how I fixed it:** During the Recently Viewed migration, the initial implementation required changes to the way `VendorPage` called the `addRecentlyViewed` function because the updated hook expected the menu item, vendor ID, and vendor name as separate arguments. I corrected the function call and tested the feature again. I confirmed that items were stored in Firestore, remained available after refreshing, moved to the top when viewed again, and synchronized between browsers.

## Week 7: User Roles, Admin Management and Firestore Security Rules

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding and implementing user profiles and roles, role-based routing, vendor applications, admin approval and rejection, vendor dashboards, menu management, shop profile editing, Firestore Security Rules, and user-specific Recently Viewed data.
- **What I kept, changed or rejected, and why:** I used the guidance to implement student, vendor, and admin roles. I added vendor application functionality so students could apply to become vendors, while administrators could approve or reject applications. I also implemented vendor dashboards for managing incoming orders, updating order statuses, managing menu items, and editing shop information such as shop name, location, and operating hours. Firestore Security Rules were implemented to control access to user profiles, vendors, menus, orders, and Recently Viewed data. I tested the main application flows using different user roles to verify that the correct permissions were applied.
- **One thing the AI got wrong and how I fixed it:** Some suggested changes required adjustments to match the existing application structure and Firestore data. I reviewed the existing components and service functions before applying updates to avoid affecting previously implemented features. I also tested vendor applications, admin approval, menu management, order status updates, and Recently Viewed functionality. I checked the Firestore Security Rules to ensure that users could not access or modify data belonging to other users without permission.

## Week 8: Performance Optimisation, Testing and Firebase Hosting

- **Tool(s):** ChatGPT.
- **What I asked for:** Help understanding and implementing React performance optimisation using `memo`, `useCallback`, `useMemo`, and lazy loading. I also requested guidance on configuring Vitest and React Testing Library, extracting checkout validation into a reusable function, writing automated tests, improving Recently Viewed, and deploying CampusEats using Firebase Hosting.
- **What I kept, changed or rejected, and why:** I followed the guidance to improve application performance using `React.memo` for the `MenuItemCard` component, `useCallback` for cart functions, `useMemo` for the Cart Context value, and lazy loading for selected pages. I configured Vitest and React Testing Library for automated testing. I extracted checkout validation logic into `validation.js` and created tests for checkout validation, `MenuItemCard`, and `ProtectedRoute`. I also extracted the Recently Viewed update logic into `features.js` to make it easier to test. I configured Firebase Hosting, added the single-page application rewrite, and successfully deployed CampusEats to Firebase Hosting.
- **One thing the AI got wrong and how I fixed it:** During implementation, some suggested code changes needed adjustments to match the existing project structure and component implementation. I reviewed the existing code before replacing components to ensure that previously implemented features continued working. I ran ESLint, automated tests, and the production build to validate the application. All 11 unit tests across four test files passed, and the production build completed successfully. Vite displayed a warning about a large JavaScript bundle, which I identified as a performance improvement opportunity rather than a build failure.

## Additional Improvements: Vendor Branding and Administration

- **Tool(s):** ChatGPT.
- **What I asked for:** Help improving the vendor card interface, creating individual vendor logos, integrating the logo images into the React application, and implementing additional admin vendor management functionality.
- **What I kept, changed or rejected, and why:** I added five manually managed vendor logos for Barakah Cafe, Saruwar Café, Ayam Gepuk Amara, Hannah's Cafe, and ZUL.CO Signature. The images were stored in the `public/images/` directory and displayed through the `VendorCard` component. I chose manual image management instead of Firebase Storage because Firebase Storage required a billing plan upgrade for the project. I also improved the vendor card layout and added admin functionality to edit and delete vendor profiles. I tested the changes, committed them to GitHub, and successfully deployed the updated application to Firebase Hosting.
- **One thing the AI got wrong and how I fixed it:** The initial logo presentation was too small and some logo images had backgrounds that did not match the vendor card design. I adjusted the logo display size and requested transparent-background versions to provide a more consistent appearance. I then replaced the image files while keeping their filenames unchanged, tested all five vendor logos on the homepage, and deployed the final changes.

---

## Overall Reflection on AI Usage

Throughout the development of CampusEats, I used ChatGPT as a learning and development assistant to understand React, Firebase, application architecture, authentication, database management, security rules, automated testing, and deployment. I did not rely on AI suggestions without checking them. I reviewed the existing project files, compared the suggested implementations with the laboratory requirements, tested the application locally, and corrected issues whenever the results did not match the expected behaviour.

This experience helped me improve my understanding of cross-platform application development and become more confident in debugging, integrating Firebase services, testing application functionality, and deploying a complete web application. AI assistance was useful for explaining unfamiliar concepts and suggesting solutions, but I remained responsible for reviewing, adapting, and testing the final implementation.