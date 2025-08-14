CREATE TABLE delivery_boys (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    address TEXT,
    password VARCHAR(255) NOT NULL,
    assigned_area VARCHAR(100),
    issued_bottle_type VARCHAR(50),
    issued_bottle_quantity INT
);

CREATE TABLE invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    invoice_date DATE NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    product_type VARCHAR(50) NOT NULL,
    product_size VARCHAR(50) NOT NULL,
    product_quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    subscription_plan VARCHAR(50),
    payment_method VARCHAR(50),
    payment_status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mode VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    payment_date DATE NOT NULL,
    amount DECIMAL(10,2) NOT NULL
);
