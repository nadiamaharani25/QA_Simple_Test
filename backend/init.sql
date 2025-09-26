CREATE DATABASE myapp_db;
USE myapp_db;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  price DECIMAL(10,2),
  image_url VARCHAR(255)
);

INSERT INTO products (name, price) VALUES ("Keyboard", 250000), ("Mouse", 150000);
