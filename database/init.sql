
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    price DECIMAL(10,2) NOT NULL,
    quantity INTEGER DEFAULT 0
);

INSERT INTO products (name, category, price, quantity)
VALUES
('Rice 5kg', 'Food', 8500, 50),
('Cooking Oil 3L', 'Food', 12000, 30),
('Sugar 2kg', 'Food', 3500, 40),
('Milk 1L', 'Dairy', 1800, 60),
('Soap', 'Household', 1500, 100);
