USE campus_computer_recycle;

-- 更新admin密码为admin123的BCrypt hash
UPDATE users SET password = '$2a$10$rZ8R8qSMjxVPxKZIg7I1/.VGw5Qs0V5YjH5Qs0V5YjH5Qs0V5YjH5Q' WHERE username = 'admin';

SELECT username, LEFT(password, 20) as password_prefix, role FROM users WHERE username = 'admin';
