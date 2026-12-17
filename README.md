# Task-5-Ecommerce-Capstone
# ShopEase – E-Commerce Capstone Project

## Project Overview
ShopEase is a simple e-commerce web application developed as part of the Python/Full Stack Development task submission. It allows users to view products, add items to a shopping cart, manage quantities, and calculate the total price.

## Features
- Responsive e-commerce user interface
- Product listing from MongoDB
- Add products to cart
- Increase and decrease product quantities
- Remove products from cart
- Clear shopping cart
- Automatic total price calculation
- REST API for product management
- MongoDB database integration

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure
```text
Task-5-Ecommerce-Capstone/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/harinikaruneegarmuralidhar-afk/Task-5-Ecommerce-Capstone.git
```

### 2. Navigate to the Backend
```bash
cd Task-5-Ecommerce-Capstone/backend
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own Mongo
