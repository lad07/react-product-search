# React Product Search and Cart App

This is a simple React application where users can search for products and add or remove them from a cart. It uses the DummyJSON API to fetch product data.

## Features

- Search products dynamically as the user types  
- Debounced search (waits 500ms after typing stops)  
- Loader shown while fetching data  
- Add to Cart and Remove from Cart functionality  
- Basic error handling for failed API requests  
- Default products shown on initial load  

## Tech Stack

- React.js  
- DummyJSON API  
- CSS (inline styles)

## API Used

**Endpoint:**  
`https://dummyjson.com/products/search?q={searchTerm}`  

**Example:**  
`https://dummyjson.com/products/search?q=watch`

## Folder Structure
src/
├── components/
│ ├── ProductList.jsx
│ ├── ProductCard.jsx
│ └── Cart.jsx
├── App.jsx
└── index.js


## Installation and Setup

1. Clone the repository:

2. Install dependencies:

3. Start the project:


The app will run at `http://localhost:3000`

## How It Works

- When the app loads, it displays a default list of products.  
- When the user types in the search box, after a short delay (500ms), an API call is made to fetch matching products.  
- A loader is displayed while waiting for the API response.  
- Each product has an “Add to Cart” button which toggles to “Remove” when clicked.  
