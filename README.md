````markdown
# Delivery Management API

This project is a backend API for managing delivery boys, invoices, and payments.  
It includes features like search, filtering, pagination, and date range queries.

---

## Features

- **Delivery Boys**
  - List all delivery boys (paginated)
  - Search by name or area
  - Get single delivery boy by ID

- **Invoices**
  - List all invoices (paginated)
  - Filter by date range
  - Get single invoice by ID
  - Create new invoice

- **Payments**
  - List all payments (paginated)
  - Filter by mode (cash, card, etc.)
  - Filter by status (paid, unpaid, pending)
  - Filter by date range

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MySQL (with Sequelize ORM)
- **Testing:** Postman

---


## Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
````

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up your database in `config/db.js`.

4. Start the server:

   ```bash
   npm start
   ```

---

## API Endpoints

### **Delivery Boys**

* `GET /api/delivery_boys` → List all delivery boys (supports `?page`, `?limit`, `?search`)
* `GET /api/delivery_boys/:id` → Get single delivery boy

### **Invoices**

* `GET /api/invoices` → List all invoices (supports `?startDate`, `?endDate`)
* `GET /api/invoices/:id` → Get single invoice
* `POST /api/invoices` → Create new invoice

### **Payments**

* `GET /api/payments` → List all payments (supports `?mode`, `?status`, `?startDate`, `?endDate`)

---

## Example Queries

* List delivery boys on page 2 with limit 5:

  ```
  GET /api/delivery_boys?page=2&limit=5
  ```

* Search payments with status `paid`:

  ```
  GET /api/payments?status=paid
  ```

* Filter invoices between dates:

  ```
  GET /api/invoices?startDate=2024-01-01&endDate=2024-02-01

