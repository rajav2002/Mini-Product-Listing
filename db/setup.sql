BEGIN;
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
INSERT INTO products (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00),
('USB-C Hub', 'Accessories', 1899.00),
('Laptop Stand', 'Desk Essentials', 1299.00),
('LED Desk Lamp', 'Desk Essentials', 1499.00),
('Portable Monitor', 'Displays', 12499.00),
('Bluetooth Speaker', 'Audio', 2499.00),
('Wired Earphones', 'Audio', 599.00),
('Desk Mat', 'Desk Essentials', 699.00);
COMMIT;
