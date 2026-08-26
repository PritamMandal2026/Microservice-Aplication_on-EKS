INSERT INTO products (name, price)
SELECT 'Laptop', 899.99
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Laptop');

INSERT INTO products (name, price)
SELECT 'Keyboard', 49.99
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Keyboard');
