# AI usage log

## Week 1
- Tool(s): ChatGPT.
- What I asked for: Help understanding the CampusEats assignment, checking my existing React components, and planning the steps to complete the requirements.
- What I kept, changed or rejected, and why: I kept the step-by-step guidance and explanations, and checked my project files against the lab checklist before making changes.
- One thing the AI got wrong and how I fixed it: I have not identified an incorrect suggestion so far. I checked the instructions against the assignment PDF and confirmed that the website runs locally.

## Week 2
- Tool(s): ChatGPT
- What I asked for:  Help understanding React props and state, creating vendor data in vendors.js, displaying menu items using .map(), implementing vendor selection, and updating the cart counter.
- What I kept, changed or rejected, and why: I used the guidance to make my components reusable, display menu items dynamically, switch between vendors, and update the cart badge. I also adjusted the component CSS class names to match the provided starter stylesheet and restore the intended interface design.
- One thing the AI got wrong and how I fixed it: The initial component updates did not use some of the CSS class names from the provided stylesheet, which caused the buttons and header to lose their intended styling. I corrected the class names and tested the production build again.

## Week 3
- Tool(s): ChatGPT
- What I asked for: Help understanding React useEffect, fetching vendor data from a JSON file, managing cart quantities, calculating the cart total, implementing checkout form validation, and handling loading and error states.
- What I kept, changed or rejected, and why: I used the guidance to load vendor data from public/api/vendors.json, manage cart items and quantities, calculate the total price dynamically, and validate the checkout form before placing an order. I also adjusted the component structure and CSS class names to match the provided starter stylesheet and maintain the intended interface design.
- One thing the AI got wrong and how I fixed it: Some initial component updates did not fully match the CSS class names used in the provided starter stylesheet, which affected the intended styling. I corrected the class names and tested the production build again.


## Week 4
- Tool(s): ChatGPT.
- What I asked for: Help understanding and implementing custom hooks, localStorage persistence, React Router, Cart Context, vendor pages, order history, menu search, and the Recently Viewed feature.
- What I kept, changed or rejected, and why: I used the step-by-step explanations to separate reusable logic into custom hooks, share cart and order state through Context, add navigation between pages, and persist cart, orders, and recently viewed menu items in localStorage. I retained menu search and improved the styling of the search input and order cards to make the interface clearer.
- One thing the AI got wrong and how I fixed it: The existing VendorCard component still used the old onSelect approach, so clicking a vendor did not navigate to its menu page. I changed it to use React Router Link and tested the navigation in the browser. I also adjusted the styling after checking the rendered interface.

## Week 5

- Tool(s): ChatGPT.
- What I asked for: Help understanding and implementing Firebase Authentication, email and password registration and login, Google sign-in, logout functionality, authentication context, Protected Routes, and user-specific Recently Viewed functionality. I also requested help debugging localStorage persistence and testing the application against the Lab 5 requirements.
- What I kept, changed or rejected, and why: I used the step-by-step guidance to configure Firebase, create reusable authentication functions using AuthContext and AuthProvider, implement login and registration pages, and protect the Cart and Orders pages from unauthenticated users. I also updated the Recently Viewed feature to use a separate localStorage key for each authenticated user based on their UID. This ensures that users have their own Recently Viewed lists and that the list is cleared when they log out. I tested the functionality by registering and logging in with different accounts, refreshing the browser, checking duplicate items, and accessing protected routes. I also updated the CartProvider to use separate localStorage keys for each authenticated user. This prevents users from sharing cart and order data. The cart is hidden when a user logs out and restored when the same user logs in again. I tested the cart persistence and user isolation with different accounts.

- One thing the AI got wrong and how I fixed it: The initial logout implementation attempted to remove a localStorage key that did not match the original key used by the Recently Viewed feature. As a result, the items were still displayed after logout. I identified the mismatch by checking the useRecentlyViewed hook and updated it to use a user-specific storage key. I also improved the useLocalStorage hook to handle changes in the storage key when users log in or log out. After making these changes, I tested the feature with two different accounts and confirmed that their Recently Viewed lists were separated. Another issue was that the initial CartProvider used a shared localStorage key for all users. I fixed this by using user-specific keys based on each Firebase UID for both cart and orders. I then tested the application to make sure users could not see each other's cart data.

## Week 6

- Tool(s): ChatGPT.
- What I asked for: Help understanding and implementing Firestore integration, seeding vendor and menu data, real-time vendor and menu updates using onSnapshot, placing and tracking orders, updating pickup times, cancelling orders, and migrating the Recently Viewed feature from localStorage to Firestore. I also requested step-by-step guidance for testing the features and checking the Firestore data.

- What I kept, changed or rejected, and why: I followed the step-by-step guidance to connect CampusEats to Firestore, seed vendor and menu data, display live updates, save orders, track order status, change pickup times, and cancel orders. I migrated Recently Viewed to Firestore using a user-specific document under `recent/{uid}`. I kept the feature limited to five items, removed duplicates, displayed the newest viewed item first, and used onSnapshot to update the list in real time. I tested the feature by refreshing the website, viewing items again, and checking the data across Safari and Chrome.

- One thing the AI got wrong and how I fixed it: The initial Recently Viewed migration required updating the way VendorPage called the addRecentlyViewed function because the new hook expected the menu item, vendor ID, and vendor name as separate arguments. I updated the function call to match the new hook implementation and tested it again. I verified that items were saved in Firestore, remained after refreshing, moved to the top when viewed again, and synchronized between browsers without refreshing.

## Week 7

- Tool(s): ChatGPT.
- What I asked for: Help understanding and implementing user profiles and roles, role-based routing, vendor applications, admin approval and rejection, vendor dashboards, menu management, shop profile editing, Firestore Security Rules, and the Recently Viewed feature. I also requested step-by-step guidance for testing the functionality, reviewing security rules, taking screenshots, and preparing the final submission.

- What I kept, changed or rejected, and why: I followed the guidance to implement user profiles with different roles, including student, vendor, and admin. I added vendor application functionality where students can apply to become vendors and administrators can approve or reject applications. I implemented vendor dashboards to manage incoming orders, update order statuses, manage menu items, and edit shop information such as shop name, location, and operating hours. I also added optional menu image URLs and continued using Firestore for storing and synchronizing data. I implemented Firestore Security Rules to control access to user profiles, vendor data, menus, orders, and Recently Viewed data. I kept the Recently Viewed feature user-specific so users can access their own data. I also tested the main functionalities by using different roles and checking the application behaviour after making changes.

- One thing the AI got wrong and how I fixed it: During implementation and testing, some changes required adjustments to match the existing application structure and Firestore data. I reviewed the existing components and services before applying changes to avoid affecting previously implemented features. I also checked the Firestore Security Rules and tested the main application flows, including vendor applications, admin approval, menu management, order status updates, and Recently Viewed functionality. When some interface or implementation changes did not work as expected, I adjusted the code and tested the functionality again. I made sure the existing features from previous weeks continued working before proceeding with the final build.

## Week 8

- Tool(s): ChatGPT.
- What I asked for: Help understanding and implementing React performance optimisation using memo, useCallback, useMemo, and lazy loading. I also requested guidance on configuring Vitest and React Testing Library, extracting checkout validation into a reusable function, writing automated tests, improving the Recently Viewed feature, and deploying CampusEats using Firebase Hosting.

- What I kept, changed or rejected, and why: I followed the step-by-step guidance to improve application performance by using React.memo for the MenuItemCard component, useCallback for cart functions, useMemo for the Cart Context value, and lazy loading for selected pages. I configured Vitest and React Testing Library to perform automated testing. I extracted the checkout validation logic into a separate validation.js file and created tests for checkout validation, MenuItemCard, and ProtectedRoute. For my personal feature, Recently Viewed, I extracted the update logic into features.js to make it easier to test. I maintained the requirement to display a maximum of five unique recently viewed items, with the newest item appearing first. I also configured Firebase Hosting, added the single-page application rewrite, and included Firestore Security Rules in firebase.json. Finally, I successfully deployed CampusEats to Firebase Hosting.

- One thing the AI got wrong and how I fixed it: During implementation, some suggested code changes needed adjustments to match the existing project structure and component implementation. I reviewed the existing code before replacing components to ensure that previously implemented features continued working. I also checked the test results and production build after making changes. The automated tests passed successfully, with 11 tests across four test files. The production build completed successfully, although Vite displayed a warning about a large JavaScript bundle. I confirmed that the Firebase deployment completed successfully and obtained the live website URL.
