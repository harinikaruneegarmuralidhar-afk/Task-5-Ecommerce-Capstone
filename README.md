# ShopEase – E-Commerce Web Application

## Project Overview

ShopEase is a full-stack e-commerce web application developed as a web development capstone project. It allows users to browse products, add new products, delete products, manage shopping cart quantities, and calculate the total cart price.

## Features

- Display products stored in MongoDB.
- Add new products with name, category, and price.
- Delete products from the product list.
- Add products to the shopping cart.
- Increase or decrease cart quantities.
- Remove products from the cart.
- Automatically calculate the total price.
- Responsive user interface.
- REST API for product management.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Structure

```text
Task-5-Ecommerce-Capstone/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/harinikaruneegarmuralidhar-afk/Task-5-Ecommerce-Capstone.git
```

### 2. Open the backend folder

```bash
cd Task-5-Ecommerce-Capstone/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not upload your `.env` file to GitHub.

### 5. Start the application

```bash
npm start
```

Open the application through the server's available browser port.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Add a product |
| GET | `/api/products/:id` | Get a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Live Demo

The ShopEase application is deployed and available online.

**Live Website:** https://shopease-mraq.onrender.com/

**GitHub Repository:** https://github.com/harinikaruneegarmuralidhar-afk/Task-5-Ecommerce-Capstone


## Author

**Harini Karuneegar Muralidhar**

GitHub: https://github.com/harinikaruneegarmuralidhar-afk

## Repository

https://github.com/harinikaruneegarmuralidhar-afk/Task-5-Ecommerce-Capstone
