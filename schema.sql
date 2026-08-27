CREATE DATABASE IF NOT EXISTS campus_bitez;
USE campus_bitez;

CREATE TABLE IF NOT EXISTS users(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(150) UNIQUE NOT NULL,
 password VARCHAR(255) NOT NULL,
 role ENUM('student','canteen','admin') DEFAULT 'student',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS foods(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 description TEXT,
 price DECIMAL(10,2) NOT NULL,
 category VARCHAR(50) NOT NULL,
 image VARCHAR(500),
 emoji VARCHAR(10) DEFAULT '🍽️',
 available BOOLEAN DEFAULT TRUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders(
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 total_amount DECIMAL(10,2) NOT NULL,
 pickup_time VARCHAR(50) NOT NULL,
 payment_status VARCHAR(30) DEFAULT 'pending',
 order_status VARCHAR(30) DEFAULT 'placed',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items(
 id INT AUTO_INCREMENT PRIMARY KEY,
 order_id INT NOT NULL,
 food_id INT NOT NULL,
 quantity INT NOT NULL,
 price DECIMAL(10,2) NOT NULL,
 FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE,
 FOREIGN KEY(food_id) REFERENCES foods(id)
);

INSERT INTO foods(name,description,price,category,emoji) VALUES
('Masala Dosa','Crispy dosa with chutney and sambar',40,'Breakfast','🥞'),
('Idli Sambar','Soft idlis with hot sambar',30,'Breakfast','🍚'),
('Veg Biryani','Aromatic vegetable biryani',80,'Lunch','🍲'),
('Veg Fried Rice','Fried rice with fresh vegetables',70,'Lunch','🍛'),
('Veg Noodles','Hot noodles tossed with vegetables',65,'Lunch','🍜'),
('Samosa','Crispy samosa with spicy filling',20,'Snacks','🥟'),
('Veg Sandwich','Fresh vegetable sandwich with cheese',45,'Snacks','🥪'),
('French Fries','Crispy golden fries',50,'Snacks','🍟'),
('Tea','Hot refreshing campus chai',15,'Drinks','☕'),
('Coffee','Fresh hot coffee',20,'Drinks','☕'),
('Fresh Lime Soda','Refreshing lime drink',30,'Drinks','🍋'),
('Milkshake','Cold creamy chocolate milkshake',60,'Drinks','🥤');