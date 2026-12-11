# 🏡 Roamora – Airbnb Inspired Listing Platform

# DEPLOYED ON RENDER -  https://roamora-qlup.onrender.com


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

## ⚙️ Installation & Setup

Follow these steps to run Roamora locally.

### 1. Clone the repository

```bash
git clone https://github.com/Kuljeetchaudhary/Roamora.git
```

### 2. Navigate to the project directory

```bash
cd Roamora
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MongoDB

Make sure MongoDB is installed and running locally.

The current development database connection is:

```javascript
mongodb://127.0.0.1:27017/juzy
```

### 5. Start the development server

```bash
npx nodemon views/server.js
```

### 6. Open in your browser

```text
http://localhost:8080
```

## 🔗 Application Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Redirect to listings |
| GET | `/contact` | Display contact page |
| GET | `/listings` | Display all listings |
| GET | `/listings/new` | Display listing creation form |
| POST | `/listings/create` | Create a new listing |
| GET | `/listings/:id` | Display a particular listing |
| GET | `/listings/edit/:id` | Display listing edit form |
| POST | `/listings/edit/save/:id` | Save updated listing |
| DELETE | `/listings/delete/:id` | Delete a listing |

## 🧠 Key Concepts Practiced

While developing Roamora, I worked with:

- Express.js routing and middleware.
- RESTful API design and CRUD operations.
- MongoDB database connectivity.
- Mongoose schemas, models, and queries.
- EJS templates and reusable layouts.
- Dynamic data rendering.
- Asynchronous JavaScript and Promises.
- Custom error-handling middleware.
- Express 5 wildcard routing.
- Git and GitHub version control.

## 🚀 Future Improvements

- User authentication and authorization.
- Property image uploads.
- Search and filtering functionality.
- Reviews and ratings.
- Booking management.
- Deployment to a production server.

## 👨‍💻 Developer

**Kuljeet Chaudhary**

- GitHub: [@Kuljeetchaudhary](https://github.com/Kuljeetchaudhary)
- LinkedIn: [Kuljeet Chaudhary](https://www.linkedin.com/in/kuljeet-a0ba7929b/)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Roamora – Discover your next destination.**
