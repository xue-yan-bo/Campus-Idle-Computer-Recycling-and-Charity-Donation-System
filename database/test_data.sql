USE campus_computer_recycle;

-- Insert test computer data
INSERT INTO computers (user_id, title, brand, model, cpu, memory, hard_disk, graphics_card, screen_size, 
                       purchase_date, price, purpose, appearance_condition, functional_status, 
                       description, status, audit_status, view_count) VALUES
(2, 'ThinkPad X1', 'Lenovo', 'ThinkPad X1 Carbon', 'Intel Core i7-10710U', '16GB', '512GB SSD', 'Integrated', 
 '14 inch', '2021-03-15', 4999.00, 'SELL', 'GOOD', 'PERFECT',
 'Lightweight and portable, suitable for office and study.', 'APPROVED', 'APPROVED', 0),

(2, 'Dell XPS 15', 'Dell', 'XPS 15', 'Intel Core i7-11800H', '32GB', '1TB SSD', 'NVIDIA GTX 1650Ti', 
 '15.6 inch', '2022-06-20', 7999.00, 'SELL', 'GOOD', 'PERFECT',
 'High performance laptop, suitable for design and programming.', 'APPROVED', 'APPROVED', 0),

(2, 'MacBook Pro M1', 'Apple', 'MacBook Pro 13', 'Apple M1', '16GB', '512GB SSD', 'Integrated', 
 '13.3 inch', '2021-11-10', 8999.00, 'SELL', 'GOOD', 'PERFECT',
 'M1 chip with excellent performance and battery life.', 'APPROVED', 'APPROVED', 0),

(2, 'ASUS ROG', 'ASUS', 'ROG Gaming', 'AMD Ryzen 9 5900HX', '32GB', '1TB SSD', 'NVIDIA RTX 3070', 
 '17.3 inch', '2022-01-05', 9999.00, 'SELL', 'NORMAL', 'GOOD',
 'High-end gaming laptop with 144Hz screen.', 'APPROVED', 'APPROVED', 0),

(2, 'HP EliteBook', 'HP', 'EliteBook 840', 'Intel Core i5-1135G7', '16GB', '512GB SSD', 'Integrated', 
 '14 inch', '2021-08-20', 3999.00, 'SELL', 'GOOD', 'PERFECT',
 'Business laptop, stable and reliable.', 'APPROVED', 'APPROVED', 0);

-- Insert computer images
INSERT INTO computer_images (computer_id, image_url, sort_order) VALUES
(1, 'https://via.placeholder.com/400x300?text=ThinkPad+X1', 1),
(2, 'https://via.placeholder.com/400x300?text=Dell+XPS+15', 1),
(3, 'https://via.placeholder.com/400x300?text=MacBook+Pro', 1),
(4, 'https://via.placeholder.com/400x300?text=ROG+Gaming', 1),
(5, 'https://via.placeholder.com/400x300?text=HP+EliteBook', 1);

SELECT 'Test data inserted successfully!' as message;
SELECT COUNT(*) as computer_count FROM computers;
