-- 创建测试账号
USE campus_computer_recycle;

-- 创建回收员账号 (密码: recycler123)
INSERT INTO users (username, password, real_name, role, phone, email, status) VALUES
('recycler', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '回收员', 'RECYCLER', '13900139000', 'recycler@campus.edu.cn', 1)
ON DUPLICATE KEY UPDATE role='RECYCLER', real_name='回收员';

-- 创建测试用户账号 (密码: user123)
INSERT INTO users (username, password, real_name, role, phone, email, status) VALUES
('testuser', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '测试用户', 'USER', '13700137000', 'user@campus.edu.cn', 1)
ON DUPLICATE KEY UPDATE role='USER', real_name='测试用户';

SELECT '账号创建成功！' AS message;
SELECT username, real_name, role, status FROM users WHERE username IN ('recycler', 'testuser', 'admin');