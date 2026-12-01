# 🏡 Roamora – Airbnb Inspired Listing Platform

**Discover stays. Explore places. Travel with Roamora.**

Roamora is an Airbnb-inspired accommodation listing web application built using **Node.js, Express.js, MongoDB, Mongoose, and EJS**. It allows users to explore available property listings and perform CRUD (Create, Read, Update, Delete) operations through a clean and user-friendly interface.

The project focuses on understanding backend development, RESTful routing, server-side rendering, database operations, middleware, and error handling.

## ✨ Features

- **Explore Listings:** View all available accommodation listings.
- **Create Listings:** Add new properties with details such as title, description, price, image, location, and country.
- **View Details:** Explore individual property information.
- **Edit Listings:** Update existing property details.
- **Delete Listings:** Remove listings from the database.
- **Dynamic Rendering:** Render pages dynamically using EJS templates.
- **Reusable Layouts:** Use EJS-Mate for layouts and reusable page components.
- **Form Validation:** Validate user input through HTML form validation.
- **Custom 404 Page:** Display a custom page for unavailable routes and listings.
- **Centralized Error Handling:** Handle asynchronous errors using a custom `ApiError` utility and Express error middleware.
- **Method Override:** Support HTTP methods such as DELETE through HTML forms.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| EJS-Mate | Reusable layouts |
| Tailwind CSS | UI styling |
| JavaScript | Application logic |
| Method-Override | Support PUT/DELETE form requests |
| Nodemon | Automatic server restart during development |

## 📂 Project Structure

```text
Roamora/
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   ├── Javascript/
│   │   └── script.js
│   │
│   └── images/
│
├── views/
│   ├── Models/
│   │   └── listing.model.js
│   │
│   ├── utills/
│   │   ├── ApiErrors.utills.js
│   │   └── ExpressError.utills.js
│   │
│   ├── layouts/
│   │   └── boilerplates.ejs
│   │
│   ├── includes/
│   │   ├── Navbar.ejs
│   │   └── footer.ejs
│   │
│   ├── listing/
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   ├── show.ejs
│   │   ├── edit.ejs
│   │   ├── contact.ejs
│   │   └── 404.ejs
│   │
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## ⚙️ Installation &