# FashionHub

A full-stack MERN e-commerce platform with:

* User Authentication
* Product Management
* Shopping Cart
* Wishlist
* Order Management
* Admin Dashboard
* Product Reviews
* Razorpay Payment Gateway

## Tech Stack

Frontend:

* React
* Tailwind CSS
* Axios

Backend:

* Node.js
* Express.js
* MongoDB
* JWT

Testing:

* Jest

## Installation

npm install

## Run Backend

npm start

## Run Tests

npm test

## Generate Coverage

npm test -- --coverage

## Testing & Coverage

The backend controllers were tested using Jest.

Covered Modules:

* Authentication Controller
* Product Controller
* Cart Controller
* Wishlist Controller
* Order Controller
* Payment Controller

Coverage Results:

* Statements: 89.4%
* Branches: 88.4%
* Functions: 100%
* Lines: 89.4%

The tests use mocked MongoDB models, JWT authentication, bcrypt hashing, and Razorpay APIs to isolate controller behavior and validate both success and error scenarios.

