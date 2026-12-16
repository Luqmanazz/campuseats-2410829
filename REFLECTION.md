# CampusEats - Weekly Reflection

## Week 1: Introduction to React

**1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?**

Imperative programming requires me to tell the browser step by step how to create or update elements. React uses a declarative approach: I describe what the interface should look like based on the current data and state, and React updates the UI when those values change.

**2. Why must a component name start with a capital letter?**

React uses a capital letter to distinguish custom components from built-in HTML elements. For example, `Header` is treated as a React component, while `header` is treated as an HTML element.

**3. What does a fragment `<>...</>` do, and why not just use a `div`?**

A fragment allows a component to return multiple elements without adding an extra element to the HTML DOM. This keeps the page structure cleaner when a wrapper is not needed.

**4. Name one benefit of splitting the UI into small components.**

Small components make the code easier to understand, maintain, and reuse. For example, the header can be updated separately without changing the whole application.

**My reflection**

In Week 1, I learned the basic structure of a React application and how to divide the interface into components. I understood that React encourages a declarative way of building interfaces instead of manually changing the DOM. This gave me a better foundation for developing CampusEats.

---

## Week 2: Props, State and Rendering Data

**1. What is the difference between props and state in React?**

Props are values passed from a parent component to a child component. State is data managed by a component that can change over time. In CampusEats, props can be used to pass vendor or menu information to reusable components, while state can manage interactions such as the selected vendor or cart count.

**2. Why is `.map()` useful when displaying a list of menu items?**

The `.map()` method allows me to transform each item in an array into a React element. This means I can display menu items dynamically from vendor data instead of writing repeated JSX for every item.

**3. Why should each item in a rendered list have a unique key?**

A unique key helps React identify which items have changed, been added, or been removed. It makes list updates more reliable and helps React update the correct elements.

**4. How does state help update the cart counter?**

When the cart state changes, React re-renders the parts of the interface that depend on that state. For example, adding an item can update the cart count shown in the header without manually changing the HTML.

**My reflection**

In Week 2, I learned how to pass data using props and manage changing information using state. I applied these concepts to display vendor and menu data dynamically and to update the cart counter. I also learned that reusable components and correct CSS class names are important for keeping the interface consistent.

---

## Week 3: Effects, JSON Data and Forms

**1. What is the purpose of `useEffect` in React?**

The `useEffect` Hook is used to perform side effects in a component, such as fetching data after a component renders. It allows the application to work with data or operations outside the normal rendering process.

**2. Why load vendor information from a JSON file instead of hard-coding every vendor in the component?**

Keeping vendor information in a JSON file separates data from presentation. It makes the data easier to manage and allows the application to render vendors and menus dynamically.

**3. Why should an application show loading and error states when fetching data?**

A loading state tells users that the application is still retrieving information. An error state gives feedback when the request fails, instead of leaving users with an empty or confusing screen.

**4. Why is checkout form validation important?**

Validation checks that required information has been entered correctly before an order is submitted. It helps prevent incomplete form submissions and gives users a chance to correct mistakes.

**My reflection**

In Week 3, I learned how to retrieve vendor data from `public/api/vendors.json` and manage the different states involved in loading that data. I also worked on cart quantities, calculating the total price, and validating the checkout form. I found that separating data from UI code makes the project easier to maintain and understand.

---

## Week 4: Custom Hooks, Context, Routing and Persistence

**1. What is a custom Hook in React, and why is it useful?**

A custom Hook is a JavaScript function that uses React Hooks to share reusable stateful logic between components. It helps keep components simpler by moving repeated logic into a separate function.

**2. What problem does React Context solve in an application like CampusEats?**

Context allows data to be shared by multiple components without passing props through every level of the component tree. In CampusEats, Cart Context helps different pages and components access shared cart information.

**3. What is the purpose of React Router?**

React Router allows users to navigate between different pages or views in a React application without manually managing page changes. In CampusEats, routes are used for the home page, vendor menu page, cart, and order history.

**4. What is the purpose of `localStorage`, and what should I consider when using it?**

`localStorage` stores data in the browser so that it can remain available after a page refresh. In CampusEats, it is used to persist information such as cart data and orders. I should consider that `localStorage` stores data in the user's browser and should not be used for sensitive information.

**5. What does the Recently Viewed feature do?**

The Recently Viewed feature keeps track of menu items that a user has viewed and displays them on the home page. In my initial implementation, the custom Hook stored the items in `localStorage`, removed duplicate entries, and kept up to five recent items.

**My reflection**

In Week 4, I learned how custom Hooks, Context, routing, and `localStorage` can work together to organize a larger React application. I initially implemented the Recently Viewed feature using a custom Hook and `localStorage`, while React Router supported navigation between the application pages. I also learned to test navigation and styling in the browser, because a component can render correctly but still need adjustments to its behaviour or appearance.

---

## Week 5: Firebase Authentication and Protected Routes

**1. What is Firebase Authentication, and why is it useful in CampusEats?**

Firebase Authentication allows users to register and sign in using methods such as email and password or Google. It helps CampusEats identify users and provide features that require an authenticated account.

**2. What is the purpose of AuthContext and AuthProvider?**

AuthProvider manages the authentication state and provides user information and authentication functions to other components. AuthContext allows components to access this information without passing props through multiple levels.

**3. Why do we need Protected Routes?**

Protected Routes prevent guests from accessing pages that require authentication, such as the Cart and Orders pages. If a guest tries to access these pages, they are redirected to the login page.

**4. Why should cart and order data be stored separately for each user?**

Using a separate `localStorage` key based on each user's Firebase UID prevents different users from sharing the same cart and order information. It also allows the same user to access their saved cart again after logging in.

**My reflection**

In Week 5, I learned how to integrate Firebase Authentication into CampusEats and manage user authentication using React Context. I implemented email and password registration, login, Google sign-in, and logout. I also used Protected Routes to restrict access to the Cart and Orders pages. During testing, I discovered that using a shared `localStorage` key could cause different users to share cart data. I improved the CartProvider by using separate storage keys based on each user's UID. This helped me understand the importance of managing user-specific data and testing authentication behaviour with different accounts.

---

## Week 6: Cloud Firestore and Real-Time Data

**1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.**

When I click the Place Order button, the checkout form calls `placeOrders()` from `services/orders.js`. This function groups the cart items by vendor and uses Firestore `writeBatch()` to save the orders into the `orders` collection. Each vendor gets a separate order document containing the customer details, items, total price, pickup time, and status. After the order is saved, the Orders page uses `subscribeToMyOrders()` to listen for changes in Firestore through `onSnapshot()`. When a new order is added, the listener receives the updated data and the React state is updated through the hook. I do not call `setOrders()` manually because `onSnapshot()` automatically keeps the Orders page updated whenever the data changes.

**2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?**

The `orders` collection is a top-level collection because orders need to be managed independently from vendors and queried directly using the student's UID. This makes it easier to retrieve a student's orders without reading through every vendor's document. Each order also stores the vendor name and the item names and prices instead of only their IDs. This is useful because the menu or vendor information may change later, but the order should still show the original details and price when the customer placed it. It also makes the order document easier to read and understand in the Firestore console.

**3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.**

My personal feature is Recently Viewed, which stores the user's recently viewed menu items in Firestore instead of `localStorage`. The data is stored in the path `recent/{uid}`, where the UID identifies the currently logged-in user. The document contains an `items` array that stores the recently viewed menu items and an `updatedAt` field that records when the data was updated. The feature uses `onSnapshot()` to listen for changes and update the Recently Viewed list automatically. The line of code that reads the data from Firestore is:

```js
setRecentItems(data.items || [])
```

This line reads the `items` array from the Firestore document and updates the Recently Viewed list displayed in the application.

**My reflection**

In Week 6, I learned how to integrate Cloud Firestore into CampusEats to store and retrieve vendors, menu items, orders, and Recently Viewed data. I used real-time listeners to keep the application updated whenever data changed. I also learned how to use `writeBatch()` to create orders and how to organize Firestore collections so that data can be queried more easily. Migrating Recently Viewed from `localStorage` to Firestore helped me understand how cloud storage can synchronize data across different browsers and devices.

---

## Week 7: Roles, Security Rules and Cloud Storage

**1. Explain one Firestore Security Rule and how it works.**

One of the Firestore Security Rules I implemented is the rule for the Recently Viewed feature:

```js
match /recent/{uid} {
  allow read, write: if isUser(uid);
}
```

This rule allows users to read and write data inside their own Recently Viewed document. The `isUser(uid)` function checks whether the authenticated user's UID matches the UID in the document path. If the UID matches, access is allowed. Otherwise, access is denied. This helps protect each user's Recently Viewed data from being accessed or modified by other users. I learned that Firestore Security Rules are important because they protect data at the database level instead of relying only on the frontend.

**2. What can students, vendors, and admins read or write according to your security rules?**

In my CampusEats application, students can read their own profiles, view approved vendors and menu items, create their own orders, and manage their orders according to the allowed conditions. Vendors can manage their own menu items and update the status of orders assigned to them. Admins have additional permissions to manage user profiles, approve or reject vendor applications, manage vendor information, and read order records. However, access to Recently Viewed data is restricted to the individual user who owns the document. These permissions are enforced through Firestore Security Rules using authentication, document ownership, and role-based access control. This ensures that users can only perform actions permitted by their roles.

**3. Why is hiding vendor buttons in React not enough to protect menu prices, and what prevents students from changing them?**

Hiding vendor buttons in React is not enough to protect menu prices because the frontend is only the user interface. A user could potentially manipulate the application or send requests directly to the database without using the normal buttons. Firestore Security Rules provide another layer of protection by checking whether the authenticated user is authorized to perform the requested action. In my project, menu write access is restricted to the vendor who owns the vendor account or an admin. This prevents students from directly modifying menu data even if they try to bypass the frontend. I learned that security must be enforced at the database level instead of relying only on frontend restrictions.

**My reflection**

In Week 7, I learned how to implement role-based access control and manage different permissions for students, vendors, and admins. I developed vendor application and admin approval features, vendor dashboards, menu management, and shop profile editing. I also learned how Firestore Security Rules protect user profiles, vendor data, menus, orders, and Recently Viewed data. Testing the different roles helped me understand how permissions affect the application behaviour. This week taught me that building a functional application is not only about creating features but also about protecting data and ensuring that users can only perform actions they are authorized to do.

---

## Week 8: Performance, Testing and Firebase Hosting

**1. List your tests (at least 3). For each: what it checks, and what bug it would catch.**

I created four test files with a total of 11 passing tests using Vitest and React Testing Library. The checkout validation tests check whether the student's name, Mahallah, and pickup time are valid before an order is submitted. These tests can catch bugs where incomplete or invalid checkout information is accepted. The MenuItemCard tests check whether menu details are displayed correctly, the Add to Cart button works, and unavailable items cannot be added. The ProtectedRoute tests verify that guest users are redirected to the login page while authenticated users can access protected pages. Finally, the Recently Viewed tests check duplicate removal, newest-first ordering, and the maximum limit of five items. These tests help identify errors in important application features before deployment.

**2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.**

I deployed my CampusEats application using Firebase Hosting under my own Firebase project, `campuseats-2410829`. First, I configured Firebase Hosting and selected the `dist` folder as the public directory. I enabled the single-page application rewrite in `firebase.json` so that React Router pages can load directly through their URLs. I also included the Firestore Security Rules configuration in the Firebase configuration file. After completing the setup, I ran `npm run deploy` to build and deploy the application and Firestore rules. My live website is https://campuseats-2410829.web.app. One important deployment issue I needed to address was direct access to routes such as `/orders`; I configured the SPA rewrite to direct these requests to `index.html` to prevent refresh-related 404 errors.

**3. One decision from Weeks 5–8 you would make differently now, and why.**

One decision I would make differently is how I planned and structured my Recently Viewed feature during the earlier weeks. Initially, the feature used `localStorage` before I migrated it to Cloud Firestore to support user-specific data and real-time updates. Looking back, I would plan the data structure and storage approach more carefully from the beginning. I would also separate the feature's main logic into a pure JavaScript function earlier instead of keeping the logic inside the custom Hook. This would make the feature easier to maintain, reuse, and test. Through this experience, I learned that good planning and separating application logic from Firebase operations can make software development more manageable.

**My reflection**

In Week 8, I learned how to improve React application performance, write automated tests, and deploy a web application using Firebase Hosting. I applied `React.memo`, `useCallback`, and `useMemo` to optimise components and functions, and used lazy loading to separate selected pages into different JavaScript chunks. I also configured Vitest and React Testing Library and created tests for checkout validation, MenuItemCard, ProtectedRoute, and my Recently Viewed feature. Separating the Recently Viewed logic into a pure JavaScript function made it easier to test important requirements such as duplicate removal, newest-first ordering, and keeping a maximum of five items. Finally, I deployed CampusEats to Firebase Hosting. This week helped me understand that developing a web application involves not only implementing features but also improving performance, testing functionality, and making the application accessible online.

---

## Overall Reflection

Across Weeks 1 to 8, I progressed from understanding basic React components to developing a multi-page CampusEats application with shared state, Firebase Authentication, Cloud Firestore, and role-based access control. I learned how to build reusable components, manage application data, handle user authentication, and protect information using Firestore Security Rules. I also developed my personal Recently Viewed feature and improved it to support user-specific cloud storage and real-time updates. During Week 8, I gained experience in performance optimisation, automated testing, and Firebase Hosting deployment. Throughout the development process, I faced challenges involving component structure, data persistence, authentication, and testing, but I learned to identify problems, review my code, and test changes before proceeding. Overall, this course improved my understanding of React and Firebase and gave me practical experience in developing, testing, and deploying a complete web application.